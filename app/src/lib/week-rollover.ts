import 'server-only';
import { and, eq } from 'drizzle-orm';
import { db } from '@/db';
import { dinners, events, extras, groceryChecks, households } from '@/db/schema';
import { now } from './clock';
import { recordEvent } from './product-events';
import type { Tx } from './store';
import { weekRolled, zonedToday } from './week';

type HouseholdWeek = { id: string; timeZone: string; weekOf: string };

/**
 * What wrapping up a week does to the data: repeating plans stay (unticked), one-off plans,
 * dinners and ticks are cleared, and hand-added groceries that weren't bought stay on the list.
 */
export async function resetForNewWeek(tx: Tx, householdId: string): Promise<void> {
  await tx.delete(events).where(and(eq(events.householdId, householdId), eq(events.repeat, false)));
  await tx.update(events).set({ done: false }).where(eq(events.householdId, householdId));
  await tx.delete(dinners).where(eq(dinners.householdId, householdId));
  await tx.delete(groceryChecks).where(eq(groceryChecks.householdId, householdId));
  await tx.delete(extras).where(and(eq(extras.householdId, householdId), eq(extras.got, true)));
}

/**
 * Keeps the household's dates on the current calendar week. When the saved week is behind (nobody
 * wrapped up), it moves to this week's Monday and every plan stays as it is: only Wrap up clears
 * anything. Safe to run from many requests at once. Returns the household with its current weekOf.
 */
export async function catchUpWeek<H extends HouseholdWeek>(household: H): Promise<H> {
  const today = zonedToday(household.timeZone, now());
  if (!weekRolled(household.weekOf, today)) return household;
  const moved = await db.update(households).set({ weekOf: today.weekOf })
    .where(and(eq(households.id, household.id), eq(households.weekOf, household.weekOf)))
    .returning({ id: households.id });
  if (moved.length) await recordEvent(household.id, 'week_auto_rolled');
  return { ...household, weekOf: today.weekOf };
}
