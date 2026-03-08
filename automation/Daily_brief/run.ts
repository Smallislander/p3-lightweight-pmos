import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

import { sendGmailMessage } from "../../tools/google_workspace";
import { braveSearch } from "../../tools/brave_client";
import { createRunContext, RunContext, withToolLogging } from "../../agent/run_context";

const CONFIG_DIR = path.resolve("config");
const LOG_PATH = path.resolve("logs/daily_brief.log");
const TEMP_DIR = path.resolve("automation/Daily_brief/temp");
const CACHE_PATH = path.join(TEMP_DIR, "cache.json");
const CACHE_HISTORY_PATH = path.join(TEMP_DIR, "cache-history.json");

function loadText(file: string) {
  return fs.readFileSync(path.join(CONFIG_DIR, file), "utf-8");
}

function loadJson<T = unknown>(file: string): T {
  return JSON.parse(loadText(file)) as T;
}

function appendLog(entry: string) {
  fs.appendFileSync(LOG_PATH, `\n[${new Date().toISOString()}] ${entry}`);
}

interface OperatorProfile {
  preferredName?: string;
  timezone?: string;
  email?: string;
  briefRecipient?: string;
}

interface SectionEntry {
  title: string;
  summary: string;
  source: string;
}

interface SectionData {
  section: string;
  entries: SectionEntry[];
}

interface CacheData {
  timestamp: string;
  sections: SectionData[];
}

interface CacheHistory {
  runs: CacheData[];
}

function formatLocalDate(timezone = "America/New_York") {
  const now = new Date();
  return new Intl.DateTimeFormat("en-US", {
    timeZone: timezone,
    dateStyle: "full"
  }).format(now);
}

function ensureTempDir() {
  if (!fs.existsSync(TEMP_DIR)) {
    fs.mkdirSync(TEMP_DIR, { recursive: true });
  }
}

function loadCache(): CacheData | null {
  if (!fs.existsSync(CACHE_PATH)) {
    return null;
  }
  try {
    const raw = fs.readFileSync(CACHE_PATH, "utf-8");
    return JSON.parse(raw) as CacheData;
  } catch (error) {
    appendLog(`Failed to read cache: ${error instanceof Error ? error.message : String(error)}`);
    return null;
  }
}

function saveCache(data: CacheData) {
  ensureTempDir();
  fs.writeFileSync(CACHE_PATH, JSON.stringify(data, null, 2));
}

function loadCacheHistory(): CacheHistory {
  if (!fs.existsSync(CACHE_HISTORY_PATH)) {
    return { runs: [] };
  }
  try {
    const raw = fs.readFileSync(CACHE_HISTORY_PATH, "utf-8");
    const parsed = JSON.parse(raw) as CacheHistory;
    return Array.isArray(parsed.runs) ? parsed : { runs: [] };
  } catch (error) {
    appendLog(`Failed to read cache history: ${error instanceof Error ? error.message : String(error)}`);
    return { runs: [] };
  }
}

function saveCacheHistory(history: CacheHistory) {
  ensureTempDir();
  fs.writeFileSync(CACHE_HISTORY_PATH, JSON.stringify(history, null, 2));
}

function appendCacheHistory(run: CacheData, maxRuns = 14) {
  const history = loadCacheHistory();
  history.runs.push(run);
  history.runs = history.runs.slice(-maxRuns);
  saveCacheHistory(history);
  return history;
}

const BRAVE_QUERIES = [
  {
    section: "Markets",
    queries: [
      "global equity markets premarket",
      "commodities snapshot latest",
      "US treasury yields move",
      "crypto market overview"
    ]
  },
  {
    section: "Macro & Policy",
    queries: [
      "central bank policy update",
      "US fiscal policy headlines",
      "global inflation data"
    ]
  },
  {
    section: "Geopolitics",
    queries: [
      "global conflict latest",
      "energy security news",
      "trade policy tensions"
    ]
  },
  {
    section: "Tech & Business",
    queries: [
      "big tech earnings today",
      "startup funding news",
      "AI industry headlines"
    ]
  },
  {
    section: "NBA Pulse",
    queries: [
      "NBA box scores last night",
      "NBA injury report official",
      "NBA trade news today",
      "NBA major injury updates"
    ]
  },
  {
    section: "Prediction & Betting Markets",
    queries: [
      "polymarket notable market moves",
      "kalshi markets odds shift",
      "us sports betting handle report",
      "nba betting lines movement today"
    ]
  }
];

const SECTION_FRESHNESS: Record<string, "pd" | "pw" | "pm"> = {
  "Markets": "pd",
  "Macro & Policy": "pw",
  "Geopolitics": "pw",
  "Tech & Business": "pd",
  "NBA Pulse": "pd",
  "Prediction & Betting Markets": "pw"
};

const DENY_DOMAIN_SNIPPETS = [
  "wikipedia.org",
  "msn.com",
  "investopedia.com",
  "pinterest.com",
  "quora.com",
  "reddit.com"
];

const PREFERRED_DOMAIN_SNIPPETS = [
  "reuters.com",
  "bloomberg.com",
  "ft.com",
  "wsj.com",
  "cnbc.com",
  "federalreserve.gov",
  "treasury.gov",
  "nba.com",
  "espn.com"
];

function scoreResult(result: SectionEntry) {
  let score = 0;
  const lowerUrl = result.source.toLowerCase();
  const lowerTitle = result.title.toLowerCase();
  const lowerSummary = result.summary.toLowerCase();

  if (!result.summary || result.summary.length < 30 || lowerSummary.includes("cannot provide a description")) {
    score -= 4;
  }

  if (DENY_DOMAIN_SNIPPETS.some((d) => lowerUrl.includes(d))) {
    score -= 4;
  }

  if (PREFERRED_DOMAIN_SNIPPETS.some((d) => lowerUrl.includes(d))) {
    score += 3;
  }

  if (lowerTitle.includes("live") || lowerTitle.includes("latest") || lowerSummary.includes("latest")) {
    score += 1;
  }

  return score;
}

function pickBestEntry(entries: SectionEntry[]) {
  if (!entries.length) return null;
  return [...entries].sort((a, b) => scoreResult(b) - scoreResult(a))[0];
}

async function collectSections(context: RunContext): Promise<SectionData[]> {
  const sections: SectionData[] = [];

  for (const block of BRAVE_QUERIES) {
    const entries: SectionEntry[] = [];
    for (const query of block.queries) {
      try {
        const freshness = SECTION_FRESHNESS[block.section] ?? "pw";
        const result = await withToolLogging(context, {
          toolName: "brave_search_api",
          requestPayload: { query, limit: 5, freshness },
          responseSerializer: (records) => records.slice(0, 3),
          fn: () => braveSearch(query, 5, { freshness })
        });

        if (result.length === 0) {
          continue;
        }

        const candidates: SectionEntry[] = result.map((item) => ({
          title: item.title ?? query,
          summary: item.description ?? `No summary available for ${query}.`,
          source: item.url
        }));

        const best = pickBestEntry(candidates);
        if (!best || scoreResult(best) < -2) {
          appendLog(`Low-signal query skipped (${query})`);
          continue;
        }

        entries.push(best);
      } catch (error) {
        appendLog(`Brave query failed (${query}): ${error instanceof Error ? error.message : String(error)}`);
      }
    }

    sections.push({
      section: block.section,
      entries
    });
  }

  return sections;
}

function normalizeTitle(title: string) {
  return title.trim().toLowerCase().replace(/\s+/g, " ");
}

function computeStorySignals(current: SectionData[], historyRuns: CacheData[], windowHours = 72) {
  const nowMs = Date.now();
  const cutoffMs = nowMs - windowHours * 60 * 60 * 1000;

  const recentRuns = historyRuns.filter((run) => {
    const ts = Date.parse(run.timestamp);
    return Number.isFinite(ts) && ts >= cutoffMs;
  });

  const previousByKey = new Map<string, { summary: string; source: string }>();
  for (const run of recentRuns) {
    for (const section of run.sections) {
      for (const entry of section.entries) {
        previousByKey.set(`${section.section}::${normalizeTitle(entry.title)}`, {
          summary: entry.summary,
          source: entry.source
        });
      }
    }
  }

  const newlyEmerging: string[] = [];
  const ongoingUpdated: string[] = [];
  const ongoingCarried: string[] = [];

  current.forEach((section) => {
    section.entries.forEach((entry) => {
      const key = `${section.section}::${normalizeTitle(entry.title)}`;
      const prior = previousByKey.get(key);

      if (!prior) {
        newlyEmerging.push(`${section.section}: ${entry.title}`);
        return;
      }

      if (prior.summary !== entry.summary || prior.source !== entry.source) {
        ongoingUpdated.push(`${section.section}: ${entry.title}`);
      } else {
        ongoingCarried.push(`${section.section}: ${entry.title}`);
      }
    });
  });

  const notable = [
    ...newlyEmerging.map((x) => `NEW — ${x}`),
    ...ongoingUpdated.map((x) => `UPDATE — ${x}`)
  ];

  return {
    notable,
    newlyEmerging,
    ongoingUpdated,
    ongoingCarried
  };
}

function renderHtmlBody(
  name: string | undefined,
  sections: SectionData[],
  notable: string[],
  ongoingCarried: string[],
  timezone?: string
) {
  const dateLabel = formatLocalDate(timezone);
  const intro = [`<p>Hi ${name ?? "there"},</p>`, `<p>Daily brief for <strong>${dateLabel}</strong>.</p>`];

  const updateList = notable.length
    ? `
      <p><strong>New or updated developments (rolling ${72}h window):</strong></p>
      <ul>
        ${notable.map((item) => `<li>${item}</li>`).join("\n")}
      </ul>
    `
    : `<p>No major new/updated developments detected in the rolling window.</p>`;

  const ongoingList = ongoingCarried.length
    ? `
      <p><strong>Continuing stories still worth tracking:</strong></p>
      <ul>
        ${ongoingCarried.slice(0, 8).map((item) => `<li>${item}</li>`).join("\n")}
      </ul>
    `
    : "";

  const deltaBlock = `${updateList}${ongoingList}`;

  const sectionBlocks = sections
    .map((section) => {
      if (section.entries.length === 0) {
        return `<h3>${section.section}</h3><p>No data collected.</p>`;
      }
      const bullets = section.entries
        .map((entry) => `<li><strong>${entry.title}:</strong> ${entry.summary} <em><a href="${entry.source}">source</a></em></li>`)
        .join("\n");
      return `<h3>${section.section}</h3><ul>${bullets}</ul>`;
    })
    .join("\n");

  const footer = `
    <p style="margin-top:16px;">
      <em>Note:</em> Brave API results are first-pass inputs; we’ll layer curated sources + Playwright collectors next.
    </p>
  `;

  return [intro.join("\n"), deltaBlock, sectionBlocks, footer].join("\n");
}

async function ensureRunContext(existing?: RunContext) {
  if (existing) {
    return { context: existing, managed: false } as const;
  }
  const context = await createRunContext({ module: "Daily_brief" });
  return { context, managed: true } as const;
}

export async function main(existingContext?: RunContext) {
  const { context, managed } = await ensureRunContext(existingContext);

  try {
    const operatorConfig = loadText("operator_config.md");
    const toolMatrix = loadText("tool_matrix.csv");
    const operatorProfile = loadJson<OperatorProfile>("operator_profile.json");

    ensureTempDir();

    const previousCache = loadCache();
    const historyBeforeRun = loadCacheHistory();
    const sections = await collectSections(context);

    const cachePayload: CacheData = {
      timestamp: new Date().toISOString(),
      sections
    };
    saveCache(cachePayload);
    appendCacheHistory(cachePayload);

    const recipient = operatorProfile.briefRecipient || operatorProfile.email;
    if (!recipient) {
      throw new Error("No brief recipient configured in operator_profile.json");
    }

    const storySignals = computeStorySignals(
      sections,
      historyBeforeRun.runs.length ? historyBeforeRun.runs : previousCache ? [previousCache] : [],
      72
    );
    const subject = `Daily Brief - ${formatLocalDate(operatorProfile.timezone)}`;
    const body = renderHtmlBody(
      operatorProfile.preferredName,
      sections,
      storySignals.notable,
      storySignals.ongoingCarried,
      operatorProfile.timezone
    );

    await withToolLogging(context, {
      toolName: "google_workspace_gmail",
      requestPayload: { to: recipient, subject },
      responseSerializer: () => ({ delivered: true }),
      fn: () => sendGmailMessage({ to: recipient, subject, body })
    });

    appendLog(`Daily Brief run ${context.runId} completed.`);
    appendLog(`Sections generated: ${sections.length}`);
    appendLog(`Delta count: ${storySignals.notable.length}`);
    appendLog(`Email delivered to ${recipient}`);
    appendLog(`Operator config length: ${operatorConfig.length}`);
    appendLog(`Tool matrix length: ${toolMatrix.length}`);

    const highlights = storySignals.notable.slice(0, 3).join(" | ") || "No major deltas";
    await context.rememberMemory({
      scope: "daily_brief",
      content: `Brief sent to ${recipient} — ${sections.length} sections, ${storySignals.notable.length} new/updated items. Highlights: ${highlights}`,
      tags: ["daily_brief", "summary"],
      expiresInMs: 7 * 24 * 60 * 60 * 1000
    });

    await context.complete({ status: "succeeded" });
  } catch (error) {
    appendLog(`Execution error: ${error instanceof Error ? error.message : String(error)}`);
    await context.complete({ status: "failed", notes: error instanceof Error ? error.message : String(error) });
    throw error;
  } finally {
    if (managed) {
      await context.dispose();
    }
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((err) => {
    appendLog(`Execution error: ${err instanceof Error ? err.message : String(err)}`);
    process.exit(1);
  });
}
