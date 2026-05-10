import { PROGRESS_RUNS, OVERSHOOT_RUNS, makeMultiPageRuns } from './fixtures';

declare const Bun: {
  serve(options: { port: number; fetch(req: Request): Response }): unknown;
};

const PORT = 4567;
const scenario = process.env.KYRO_MOCK_SCENARIO ?? 'progress';

const PAGE1_RUNS = makeMultiPageRuns(200, '2026-05-11T09:00:00+09:00');
const PAGE2_RUNS = makeMultiPageRuns(50, '2026-05-10T09:00:00+09:00');
const CURSOR_TOKEN = 'mock-cursor-page2';

const server = Bun.serve({
  port: PORT,
  fetch(req) {
    const url = new URL(req.url);

    if (url.pathname !== '/runs') {
      return new Response(JSON.stringify({ error: 'not found' }), {
        status: 404,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    switch (scenario) {
      case 'empty':
        return json({ runs: [], next_cursor: null });

      case 'progress':
        return json({ runs: PROGRESS_RUNS, next_cursor: null });

      case 'overshoot':
        return json({ runs: OVERSHOOT_RUNS, next_cursor: null });

      case 'multi-page': {
        const cursor = url.searchParams.get('cursor');
        if (cursor === CURSOR_TOKEN) {
          return json({ runs: PAGE2_RUNS, next_cursor: null });
        }
        return json({ runs: PAGE1_RUNS, next_cursor: CURSOR_TOKEN });
      }

      case 'unauthorized':
        return new Response(JSON.stringify({ error: 'unauthorized' }), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });

      case 'server-error':
        return new Response('Internal Server Error', { status: 500 });

      default:
        return json({ runs: PROGRESS_RUNS, next_cursor: null });
    }
  },
});

function json(data: unknown): Response {
  return new Response(JSON.stringify(data), {
    headers: { 'Content-Type': 'application/json' },
  });
}

console.log(`Kyro mock server running on http://localhost:${PORT} [scenario: ${scenario}]`);
