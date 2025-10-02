import { pgTable, text, serial, integer, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  email: text("email"),
  callSign: text("call_sign").unique(),
  role: text("role").notNull().default("student"), // student or teacher
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const classes = pgTable("classes", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  teacherId: integer("teacher_id").notNull().references(() => users.id),
  classCode: text("class_code").notNull().unique(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const classStudents = pgTable("class_students", {
  id: serial("id").primaryKey(),
  classId: integer("class_id").notNull().references(() => classes.id),
  studentId: integer("student_id").notNull().references(() => users.id),
  joinedAt: timestamp("joined_at").defaultNow().notNull(),
});

export const studentProgress = pgTable("student_progress", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => users.id),
  xp: integer("xp").notNull().default(0),
  level: integer("level").notNull().default(1),
  rank: text("rank").notNull().default("Signal Scout"),
  unlockedStations: jsonb("unlocked_stations").$type<string[]>().notNull().default(["station1"]),
  completedLessons: jsonb("completed_lessons").$type<string[]>().notNull().default([]),
  earnedBadges: jsonb("earned_badges").$type<string[]>().notNull().default([]),
  quizScores: jsonb("quiz_scores").$type<Record<string, number>>().notNull().default({}),
  miniGameStats: jsonb("mini_game_stats").$type<Record<string, number>>().notNull().default({}),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const examResults = pgTable("exam_results", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => users.id),
  score: integer("score").notNull(),
  totalQuestions: integer("total_questions").notNull(),
  percentage: integer("percentage").notNull(),
  passed: boolean("passed").notNull(),
  answers: jsonb("answers").$type<Record<string, number>>().notNull(),
  completedAt: timestamp("completed_at").defaultNow().notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
  email: true,
  role: true,
});

export const insertClassSchema = createInsertSchema(classes).pick({
  name: true,
  teacherId: true,
  classCode: true,
});

export const insertProgressSchema = createInsertSchema(studentProgress).omit({
  id: true,
  updatedAt: true,
});

export const insertExamResultSchema = createInsertSchema(examResults).omit({
  id: true,
  completedAt: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type Class = typeof classes.$inferSelect;
export type StudentProgress = typeof studentProgress.$inferSelect;
export type ExamResult = typeof examResults.$inferSelect;
