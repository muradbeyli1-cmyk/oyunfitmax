import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

const globalForDb = globalThis as typeof globalThis & {
  __arenaNextJsPostgresqlPool?: Pool;
  __arenaDbTablesInitialized?: Promise<void>;
};

const initSql = `
CREATE TABLE IF NOT EXISTS "users" (
  "id" serial PRIMARY KEY NOT NULL,
  "email" text NOT NULL UNIQUE,
  "password_hash" text NOT NULL,
  "name" text NOT NULL,
  "role" text DEFAULT 'parent' NOT NULL,
  "created_at" timestamp DEFAULT now() NOT NULL
);

CREATE TABLE IF NOT EXISTS "sessions" (
  "token" text PRIMARY KEY NOT NULL,
  "user_id" integer NOT NULL REFERENCES "users"("id") ON DELETE cascade,
  "expires_at" timestamp NOT NULL
);

CREATE TABLE IF NOT EXISTS "profiles" (
  "id" serial PRIMARY KEY NOT NULL,
  "user_id" integer NOT NULL REFERENCES "users"("id") ON DELETE cascade,
  "name" text NOT NULL,
  "gender" text NOT NULL,
  "birth_date" text NOT NULL,
  "avatar" text DEFAULT '🦊' NOT NULL,
  "coins" integer DEFAULT 0 NOT NULL,
  "created_at" timestamp DEFAULT now() NOT NULL
);

CREATE TABLE IF NOT EXISTS "game_results" (
  "id" serial PRIMARY KEY NOT NULL,
  "profile_id" integer NOT NULL REFERENCES "profiles"("id") ON DELETE cascade,
  "game_key" text NOT NULL,
  "skill" text NOT NULL,
  "level" integer NOT NULL,
  "score" integer NOT NULL,
  "points" integer NOT NULL,
  "correct" integer NOT NULL,
  "wrong" integer NOT NULL,
  "duration_sec" integer DEFAULT 0 NOT NULL,
  "stars" integer DEFAULT 0 NOT NULL,
  "plan_date" text,
  "played_at" timestamp DEFAULT now() NOT NULL
);
CREATE INDEX IF NOT EXISTS "game_results_profile_idx" ON "game_results" ("profile_id", "played_at");

CREATE TABLE IF NOT EXISTS "game_progress" (
  "id" serial PRIMARY KEY NOT NULL,
  "profile_id" integer NOT NULL REFERENCES "profiles"("id") ON DELETE cascade,
  "game_key" text NOT NULL,
  "level" integer DEFAULT 1 NOT NULL,
  "plays" integer DEFAULT 0 NOT NULL,
  "best_score" integer DEFAULT 0 NOT NULL,
  "best_points" integer DEFAULT 0 NOT NULL
);
CREATE UNIQUE INDEX IF NOT EXISTS "game_progress_unique" ON "game_progress" ("profile_id", "game_key");

CREATE TABLE IF NOT EXISTS "daily_plans" (
  "id" serial PRIMARY KEY NOT NULL,
  "profile_id" integer NOT NULL REFERENCES "profiles"("id") ON DELETE cascade,
  "plan_date" text NOT NULL,
  "game_keys" text NOT NULL
);
CREATE UNIQUE INDEX IF NOT EXISTS "daily_plans_unique" ON "daily_plans" ("profile_id", "plan_date");

CREATE TABLE IF NOT EXISTS "norms" (
  "id" serial PRIMARY KEY NOT NULL,
  "age" integer NOT NULL,
  "gender" text NOT NULL,
  "skill" text NOT NULL,
  "mean" real NOT NULL,
  "sd" real NOT NULL
);
CREATE UNIQUE INDEX IF NOT EXISTS "norms_unique" ON "norms" ("age", "gender", "skill");
`;

function getPool(): Pool {
  if (!globalForDb.__arenaNextJsPostgresqlPool) {
    const databaseUrl = process.env.DATABASE_URL;
    if (!databaseUrl) {
      throw new Error("DATABASE_URL is required");
    }
    const rawPool = new Pool({
      connectionString: databaseUrl,
    });

    globalForDb.__arenaDbTablesInitialized = rawPool
      .query(initSql)
      .then(() => {})
      .catch((err) => {
        console.error("DB init error:", err);
      });

    globalForDb.__arenaNextJsPostgresqlPool = new Proxy(rawPool, {
      get(target, prop, receiver) {
        if (prop === "query") {
          return async (...args: any[]) => {
            if (globalForDb.__arenaDbTablesInitialized) {
              await globalForDb.__arenaDbTablesInitialized;
            }
            return (target.query as any)(...args);
          };
        }
        const val = Reflect.get(target, prop, receiver);
        return typeof val === "function" ? val.bind(target) : val;
      },
    });
  }
  return globalForDb.__arenaNextJsPostgresqlPool;
}

export const pool = new Proxy({} as Pool, {
  get(_, prop) {
    return (getPool() as any)[prop];
  },
});

export const db = new Proxy({} as ReturnType<typeof drizzle>, {
  get(_, prop) {
    return (drizzle(getPool()) as any)[prop];
  },
});
