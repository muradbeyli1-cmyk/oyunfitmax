import {
  pgTable,
  serial,
  text,
  integer,
  timestamp,
  real,
  uniqueIndex,
  index,
} from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  name: text("name").notNull(),
  role: text("role").notNull().default("parent"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const sessions = pgTable("sessions", {
  token: text("token").primaryKey(),
  userId: integer("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  expiresAt: timestamp("expires_at").notNull(),
});

export const profiles = pgTable("profiles", {
  id: serial("id").primaryKey(),
  userId: integer("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  gender: text("gender").notNull(), // "oglan" | "qiz"
  birthDate: text("birth_date").notNull(), // YYYY-MM-DD
  avatar: text("avatar").notNull().default("🦊"),
  coins: integer("coins").notNull().default(0),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const gameResults = pgTable(
  "game_results",
  {
    id: serial("id").primaryKey(),
    profileId: integer("profile_id")
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    gameKey: text("game_key").notNull(),
    skill: text("skill").notNull(),
    level: integer("level").notNull(),
    score: integer("score").notNull(),
    points: integer("points").notNull(),
    correct: integer("correct").notNull(),
    wrong: integer("wrong").notNull(),
    durationSec: integer("duration_sec").notNull().default(0),
    stars: integer("stars").notNull().default(0),
    planDate: text("plan_date"),
    playedAt: timestamp("played_at").notNull().defaultNow(),
  },
  (t) => [index("game_results_profile_idx").on(t.profileId, t.playedAt)],
);

export const gameProgress = pgTable(
  "game_progress",
  {
    id: serial("id").primaryKey(),
    profileId: integer("profile_id")
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    gameKey: text("game_key").notNull(),
    level: integer("level").notNull().default(1),
    plays: integer("plays").notNull().default(0),
    bestScore: integer("best_score").notNull().default(0),
    bestPoints: integer("best_points").notNull().default(0),
  },
  (t) => [uniqueIndex("game_progress_unique").on(t.profileId, t.gameKey)],
);

export const dailyPlans = pgTable(
  "daily_plans",
  {
    id: serial("id").primaryKey(),
    profileId: integer("profile_id")
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    planDate: text("plan_date").notNull(),
    gameKeys: text("game_keys").notNull(),
  },
  (t) => [uniqueIndex("daily_plans_unique").on(t.profileId, t.planDate)],
);

export const norms = pgTable(
  "norms",
  {
    id: serial("id").primaryKey(),
    age: integer("age").notNull(),
    gender: text("gender").notNull(),
    skill: text("skill").notNull(),
    mean: real("mean").notNull(),
    sd: real("sd").notNull(),
  },
  (t) => [uniqueIndex("norms_unique").on(t.age, t.gender, t.skill)],
);
