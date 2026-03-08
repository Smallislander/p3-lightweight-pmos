import { loadEnvFile } from "./env_loader";

export interface BraveResult {
  title: string;
  url: string;
  description?: string;
}

export async function braveSearch(
  query: string,
  limit = 5,
  options?: { freshness?: "pd" | "pw" | "pm" | "py" | string }
): Promise<BraveResult[]> {
  const env = loadEnvFile("brave");
  const apiKey = env["BRAVE_API_KEY"];
  if (!apiKey) {
    throw new Error("BRAVE_API_KEY missing in .env/brave");
  }

  const params = new URLSearchParams({
    q: query,
    count: String(limit)
  });
  if (options?.freshness) {
    params.set("freshness", options.freshness);
  }

  const response = await fetch(`https://api.search.brave.com/res/v1/web/search?${params.toString()}`, {
    headers: {
      "X-Subscription-Token": apiKey
    }
  });

  if (!response.ok) {
    throw new Error(`Brave search failed (${response.status}): ${await response.text()}`);
  }

  const data = await response.json();
  const webResults = data.web?.results ?? [];

  return webResults.map((item: any) => ({
    title: item.title,
    url: item.url,
    description: item.description
  }));
}
