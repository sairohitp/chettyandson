import { sql } from "drizzle-orm";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

const now = sql`(strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))`;

/** Messages from the contact, feedback and security forms. Deleted after 12 months by the scheduled job in workers/app.ts. */
export const submissions = sqliteTable("submissions", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  kind: text("kind", { enum: ["contact", "feedback", "security"] }).notNull(),
  name: text("name"),
  email: text("email"),
  topic: text("topic"),
  message: text("message").notNull(),
  createdAt: text("created_at").notNull().default(now),
});

/** Subscription Center choices. One row per email address; removed when the visitor clears every topic. */
export const subscriptions = sqliteTable("subscriptions", {
  email: text("email").primaryKey(),
  topics: text("topics", { mode: "json" }).$type<string[]>().notNull(),
  createdAt: text("created_at").notNull().default(now),
  updatedAt: text("updated_at").notNull().default(now),
});

/** Last good quote response per city, so the home page can fall back to it when the provider fails. */
export const marketSnapshots = sqliteTable("market_snapshots", {
  city: text("city").primaryKey(),
  payload: text("payload", { mode: "json" }).notNull(),
  fetchedAt: integer("fetched_at").notNull(),
});
