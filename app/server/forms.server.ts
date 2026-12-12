import { lt, sql } from "drizzle-orm";
import { getDb, type Db } from "./db.server";
import { submissions, subscriptions } from "./schema";

type Kind = (typeof submissions.$inferInsert)["kind"];

export async function saveSubmission(kind: Kind, fields: { name?: string | null; email?: string | null; topic?: string | null; message: string }, db: Db = getDb()) {
  await db.insert(submissions).values({ kind, ...fields });
}

/** Saves the chosen topics, or removes the address when no topic is chosen. Returns what happened. */
export async function saveSubscription(email: string, topics: string[], db: Db = getDb()): Promise<"saved" | "removed"> {
  if (topics.length === 0) {
    await db.delete(subscriptions).where(sql`${subscriptions.email} = ${email}`);
    return "removed";
  }
  await db
    .insert(subscriptions)
    .values({ email, topics })
    .onConflictDoUpdate({ target: subscriptions.email, set: { topics, updatedAt: sql`(strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))` } });
  return "saved";
}

/** Deletes form submissions older than the retention period stated in the privacy policy. */
export async function purgeOldSubmissions(db: Db = getDb(), months = 12) {
  const cutoff = new Date();
  cutoff.setUTCMonth(cutoff.getUTCMonth() - months);
  await db.delete(submissions).where(lt(submissions.createdAt, cutoff.toISOString()));
}
