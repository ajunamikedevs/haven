import { eq } from 'drizzle-orm';
import { notFound } from 'next/navigation';
import { db } from '@/db';
import { households } from '@/db/schema';
import { getHousehold, getUser } from '@/lib/dal';

// End-to-end tests only (HAVEN_E2E=1, never in production): sets the signed-in household's saved
// week (and whether it is the example week), so a week nobody wrapped up can be tested without waiting.
export async function POST(req: Request) {
  if (process.env.NODE_ENV === 'production' || process.env.HAVEN_E2E !== '1') notFound();
  const user = await getUser();
  const household = user && (await getHousehold(user.id));
  if (!household) return Response.json({ error: 'sign in first' }, { status: 401 });
  const { weekOf, isExample } = (await req.json()) as { weekOf: string; isExample?: boolean };
  if (!/^\d{4}-\d{2}-\d{2}$/.test(weekOf)) return Response.json({ error: 'weekOf must be YYYY-MM-DD' }, { status: 400 });
  await db.update(households).set({ weekOf, ...(isExample === undefined ? {} : { isExample }) }).where(eq(households.id, household.id));
  return Response.json({ ok: true });
}
