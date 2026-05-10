import 'server-only';
import type { KyroRun, KyroRunsResponse } from '@/types';
import { KYRO_API_BASE, KYRO_FETCH_REVALIDATE_S, getKyroToken } from '@/lib/config';

export class KyroError extends Error {
  constructor(
    public readonly status: number,
    public readonly body: string,
  ) {
    super(`Kyro API error ${status}`);
    this.name = 'KyroError';
  }
}

type FetchPageOpts = { cursor?: string; limit?: number };

async function fetchPage(opts: FetchPageOpts = {}): Promise<KyroRunsResponse> {
  const url = new URL(`${KYRO_API_BASE}/runs`);
  url.searchParams.set('limit', String(opts.limit ?? 200));
  if (opts.cursor) url.searchParams.set('cursor', opts.cursor);

  const res = await fetch(url.toString(), {
    headers: { Authorization: `Bearer ${getKyroToken()}` },
    next: { revalidate: KYRO_FETCH_REVALIDATE_S },
  });

  if (!res.ok) {
    // Read body but NEVER log the Authorization header
    const body = await res.text().catch(() => '');
    throw new KyroError(res.status, body.slice(0, 200));
  }

  const data: unknown = await res.json();
  // API may return bare array or { runs, next_cursor }
  if (Array.isArray(data)) {
    return { runs: data as KyroRun[], next_cursor: null };
  }
  return data as KyroRunsResponse;
}

/**
 * Fetch all runs with started_at >= sinceIso.
 * Paginates until a page contains a run older than sinceIso, or no more pages.
 * Max pages safety cap: 10.
 */
export async function fetchRunsSince(
  sinceIso: string,
  maxPages = 10,
): Promise<KyroRun[]> {
  const out: KyroRun[] = [];
  let cursor: string | undefined = undefined;

  for (let i = 0; i < maxPages; i++) {
    const page = await fetchPage({ cursor, limit: 200 });

    let foundOlder = false;
    for (const r of page.runs) {
      if (new Date(r.started_at).getTime() >= new Date(sinceIso).getTime()) {
        out.push(r);
      } else {
        foundOlder = true;
      }
    }

    // Stop if we hit a run older than sinceIso, or no more pages
    if (foundOlder || !page.next_cursor || page.runs.length === 0) break;
    cursor = page.next_cursor;
  }

  return out;
}
