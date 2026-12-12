import { notFound } from 'next/navigation';

// End-to-end tests only (HAVEN_E2E=1, never in production): moves the server's clock to `now`
// (an ISO time), or back to HAVEN_FAKE_NOW when `now` is null, so day-of-week rules can be tested.
export async function POST(req: Request) {
  if (process.env.NODE_ENV === 'production' || process.env.HAVEN_E2E !== '1') notFound();
  const { now } = (await req.json()) as { now: string | null };
  if (now !== null && Number.isNaN(Date.parse(now))) return Response.json({ error: 'now must be an ISO time or null' }, { status: 400 });
  (globalThis as { havenTestNow?: string }).havenTestNow = now ?? undefined;
  return Response.json({ ok: true });
}
