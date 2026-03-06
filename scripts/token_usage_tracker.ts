#!/usr/bin/env tsx
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

interface OpenClawSession {
  key: string;
  kind?: string;
  updatedAt?: number;
  ageMs?: number;
  sessionId?: string;
  systemSent?: boolean;
  abortedLastRun?: boolean;
  inputTokens?: number;
  outputTokens?: number;
  totalTokens?: number;
  totalTokensFresh?: boolean;
  model?: string;
  contextTokens?: number;
}

interface SessionsPayload {
  path?: string;
  count?: number;
  sessions?: OpenClawSession[];
}

interface Snapshot {
  label: string;
  sessionKey: string;
  takenAtIso: string;
  takenAtMs: number;
  model: string | null;
  kind: string | null;
  sessionId: string | null;
  totalTokens: number | null;
  inputTokens: number | null;
  outputTokens: number | null;
  contextTokens: number | null;
  totalTokensFresh: boolean | null;
}

interface Report {
  label: string;
  sessionKey: string;
  startedAtIso: string;
  endedAtIso: string;
  durationMs: number;
  durationHuman: string;
  modelStart: string | null;
  modelEnd: string | null;
  totalTokensStart: number | null;
  totalTokensEnd: number | null;
  totalTokensDelta: number | null;
  inputTokensStart: number | null;
  inputTokensEnd: number | null;
  inputTokensDelta: number | null;
  outputTokensStart: number | null;
  outputTokensEnd: number | null;
  outputTokensDelta: number | null;
  notes: string[];
}

const DEFAULT_SESSION_KEY = process.env.OPENCLAW_TRACK_SESSION ?? 'agent:main:main';
const TRACK_DIR = path.resolve(process.cwd(), 'logs', 'token-usage');

function main(): void {
  const { command, label, sessionKey } = parseArgs(process.argv.slice(2));
  mkdirSync(TRACK_DIR, { recursive: true });

  switch (command) {
    case 'start': {
      const snapshot = getSnapshot(label, sessionKey);
      writeJson(snapshotPath(label), snapshot);
      printStart(snapshot);
      return;
    }
    case 'end': {
      const startPath = snapshotPath(label);
      if (!existsSync(startPath)) {
        fail(
          `No start snapshot found for label "${label}". Run:\n  npm run tokens:track -- start ${shellEscape(
            label,
          )}`,
        );
      }

      const start = readJson<Snapshot>(startPath);
      const end = getSnapshot(label, sessionKey ?? start.sessionKey);
      const report = buildReport(start, end);
      writeJson(reportPath(label), report);
      printEnd(report);
      return;
    }
    case 'snapshot': {
      const snapshot = getSnapshot(label, sessionKey);
      console.log(JSON.stringify(snapshot, null, 2));
      return;
    }
    default:
      fail(`Unsupported command: ${String(command)}`);
  }
}

function parseArgs(args: string[]): {
  command: 'start' | 'end' | 'snapshot';
  label: string;
  sessionKey?: string;
} {
  if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
    printHelp();
    process.exit(0);
  }

  const command = args[0];
  if (command !== 'start' && command !== 'end' && command !== 'snapshot') {
    fail(`Unknown command: ${command}`);
  }

  let label: string | undefined;
  let sessionKey: string | undefined;

  for (let i = 1; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === '--session') {
      sessionKey = args[i + 1];
      if (!sessionKey) {
        fail('Missing value after --session');
      }
      i += 1;
      continue;
    }

    if (arg.startsWith('--')) {
      fail(`Unknown flag: ${arg}`);
    }

    if (!label) {
      label = arg;
      continue;
    }

    fail(`Unexpected extra argument: ${arg}`);
  }

  if (!label) {
    fail('Missing label. Example: npm run tokens:track -- start booking-dry-run');
  }

  return {
    command,
    label,
    sessionKey,
  };
}

function printHelp(): void {
  console.log(`Token usage tracker\n\nUsage:\n  npm run tokens:track -- start <label> [--session <sessionKey>]\n  npm run tokens:track -- end <label> [--session <sessionKey>]\n  npm run tokens:track -- snapshot <label> [--session <sessionKey>]\n\nDefaults:\n  sessionKey: ${DEFAULT_SESSION_KEY}\n  output dir: ${TRACK_DIR}\n\nExample:\n  npm run tokens:track -- start booking-dry-run\n  # ... run the test ...\n  npm run tokens:track -- end booking-dry-run\n`);
}

function getSnapshot(label: string, requestedSessionKey?: string): Snapshot {
  const sessionKey = requestedSessionKey ?? DEFAULT_SESSION_KEY;
  const payload = readSessions();
  const session = payload.sessions?.find((item) => item.key === sessionKey);

  if (!session) {
    const candidates = (payload.sessions ?? []).map((item) => item.key).slice(0, 10);
    fail(
      `Session not found: ${sessionKey}${
        candidates.length > 0 ? `\nAvailable examples:\n  - ${candidates.join('\n  - ')}` : ''
      }`,
    );
  }

  return {
    label,
    sessionKey,
    takenAtIso: new Date().toISOString(),
    takenAtMs: Date.now(),
    model: session.model ?? null,
    kind: session.kind ?? null,
    sessionId: session.sessionId ?? null,
    totalTokens: asNumberOrNull(session.totalTokens),
    inputTokens: asNumberOrNull(session.inputTokens),
    outputTokens: asNumberOrNull(session.outputTokens),
    contextTokens: asNumberOrNull(session.contextTokens),
    totalTokensFresh:
      typeof session.totalTokensFresh === 'boolean' ? session.totalTokensFresh : null,
  };
}

function readSessions(): SessionsPayload {
  const output = execFileSync('openclaw', ['sessions', '--json'], {
    cwd: process.cwd(),
    encoding: 'utf8',
    env: process.env,
    maxBuffer: 10 * 1024 * 1024,
  });

  const jsonText = extractJsonObject(output);
  try {
    return JSON.parse(jsonText) as SessionsPayload;
  } catch (error) {
    const details = error instanceof Error ? error.message : String(error);
    fail(`Could not parse openclaw sessions output as JSON: ${details}`);
  }
}

function extractJsonObject(raw: string): string {
  const firstBrace = raw.indexOf('{');
  if (firstBrace === -1) {
    fail(`No JSON object found in openclaw output:\n${raw}`);
  }
  return raw.slice(firstBrace).trim();
}

function buildReport(start: Snapshot, end: Snapshot): Report {
  const notes: string[] = [];
  if (start.sessionKey !== end.sessionKey) {
    notes.push('End snapshot used a different session key than the start snapshot.');
  }
  if (start.model && end.model && start.model !== end.model) {
    notes.push(`Model changed during tracking: ${start.model} -> ${end.model}`);
  }

  const totalTokensDelta = delta(start.totalTokens, end.totalTokens);
  const inputTokensDelta = delta(start.inputTokens, end.inputTokens);
  const outputTokensDelta = delta(start.outputTokens, end.outputTokens);

  if (totalTokensDelta !== null && totalTokensDelta < 0) {
    notes.push(
      'Total token delta is negative. This usually means compaction/session reset happened mid-test, so the estimate is not reliable.',
    );
  }

  return {
    label: start.label,
    sessionKey: end.sessionKey,
    startedAtIso: start.takenAtIso,
    endedAtIso: end.takenAtIso,
    durationMs: Math.max(0, end.takenAtMs - start.takenAtMs),
    durationHuman: formatDuration(Math.max(0, end.takenAtMs - start.takenAtMs)),
    modelStart: start.model,
    modelEnd: end.model,
    totalTokensStart: start.totalTokens,
    totalTokensEnd: end.totalTokens,
    totalTokensDelta,
    inputTokensStart: start.inputTokens,
    inputTokensEnd: end.inputTokens,
    inputTokensDelta,
    outputTokensStart: start.outputTokens,
    outputTokensEnd: end.outputTokens,
    outputTokensDelta,
    notes,
  };
}

function printStart(snapshot: Snapshot): void {
  console.log(`Started token tracking for "${snapshot.label}"`);
  console.log(`Session: ${snapshot.sessionKey}`);
  console.log(`Time:    ${snapshot.takenAtIso}`);
  console.log(`Model:   ${snapshot.model ?? 'unknown'}`);
  console.log(`Tokens:  ${formatMaybe(snapshot.totalTokens)} total`);
  console.log(`Saved:   ${snapshotPath(snapshot.label)}`);
}

function printEnd(report: Report): void {
  console.log(`Finished token tracking for "${report.label}"`);
  console.log(`Session:      ${report.sessionKey}`);
  console.log(`Started:      ${report.startedAtIso}`);
  console.log(`Ended:        ${report.endedAtIso}`);
  console.log(`Duration:     ${report.durationHuman}`);
  console.log(`Model:        ${report.modelEnd ?? report.modelStart ?? 'unknown'}`);
  console.log(
    `Total tokens: ${formatMaybe(report.totalTokensStart)} -> ${formatMaybe(report.totalTokensEnd)} (delta ${formatMaybe(
      report.totalTokensDelta,
      true,
    )})`,
  );
  console.log(
    `Input tokens: ${formatMaybe(report.inputTokensStart)} -> ${formatMaybe(report.inputTokensEnd)} (delta ${formatMaybe(
      report.inputTokensDelta,
      true,
    )})`,
  );
  console.log(
    `Output tokens:${formatMaybe(report.outputTokensStart)} -> ${formatMaybe(report.outputTokensEnd)} (delta ${formatMaybe(
      report.outputTokensDelta,
      true,
    )})`,
  );
  if (report.notes.length > 0) {
    console.log('Notes:');
    for (const note of report.notes) {
      console.log(`- ${note}`);
    }
  }
  console.log(`Saved:        ${reportPath(report.label)}`);
}

function snapshotPath(label: string): string {
  return path.join(TRACK_DIR, `${safeLabel(label)}.start.json`);
}

function reportPath(label: string): string {
  return path.join(TRACK_DIR, `${safeLabel(label)}.report.json`);
}

function safeLabel(label: string): string {
  return label.replace(/[^a-zA-Z0-9._-]+/g, '-');
}

function writeJson(filePath: string, value: unknown): void {
  writeFileSync(filePath, `${JSON.stringify(value, null, 2)}\n`, 'utf8');
}

function readJson<T>(filePath: string): T {
  return JSON.parse(readFileSync(filePath, 'utf8')) as T;
}

function asNumberOrNull(value: unknown): number | null {
  return typeof value === 'number' && Number.isFinite(value) ? value : null;
}

function delta(start: number | null, end: number | null): number | null {
  if (start === null || end === null) {
    return null;
  }
  return end - start;
}

function formatDuration(durationMs: number): string {
  const totalSeconds = Math.floor(durationMs / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const parts: string[] = [];
  if (hours > 0) parts.push(`${hours}h`);
  if (minutes > 0 || hours > 0) parts.push(`${minutes}m`);
  parts.push(`${seconds}s`);
  return parts.join(' ');
}

function formatMaybe(value: number | null, signed = false): string {
  if (value === null) {
    return 'n/a';
  }
  return signed ? value.toLocaleString('en-US', { signDisplay: 'always' }) : value.toLocaleString('en-US');
}

function shellEscape(value: string): string {
  return /^[a-zA-Z0-9._/-]+$/.test(value) ? value : JSON.stringify(value);
}

function fail(message: string): never {
  console.error(message);
  process.exit(1);
}

main();
