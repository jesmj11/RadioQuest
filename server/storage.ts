import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";
import { eq, and } from "drizzle-orm";
import bcrypt from "bcrypt";
import * as schema from "@shared/schema";
import type { User, InsertUser, Class, StudentProgress, ExamResult } from "@shared/schema";

const sql = neon(process.env.DATABASE_URL!);
export const db = drizzle(sql);

const SALT_ROUNDS = 10;

// Generate a realistic ham radio call sign
function generateCallSign(): string {
  const prefixes = ['K', 'N', 'W'];
  const secondaryPrefixes = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'L', 'M'];
  const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
  const region = Math.floor(Math.random() * 10); // 0-9
  
  // 70% chance of simple format (K6ABC), 30% chance of format with secondary letter (KD7XYZ)
  if (Math.random() < 0.7) {
    // Simple format: K6ABC, N2MH, W1AW
    const length = Math.random() < 0.5 ? 2 : 3; // 2 or 3 letters at end
    const letters = Array.from({ length }, () => 
      String.fromCharCode(65 + Math.floor(Math.random() * 26))
    ).join('');
    return `${prefix}${region}${letters}`;
  } else {
    // Format with secondary letter: KD7XYZ, NE4ABC
    const secondary = secondaryPrefixes[Math.floor(Math.random() * secondaryPrefixes.length)];
    const letters = Array.from({ length: 3 }, () => 
      String.fromCharCode(65 + Math.floor(Math.random() * 26))
    ).join('');
    return `${prefix}${secondary}${region}${letters}`;
  }
}

export interface IStorage {
  // User methods
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: number, updates: Partial<Omit<User, "id" | "createdAt">>): Promise<User | undefined>;
  deleteUser(id: number): Promise<void>;
  verifyPassword(username: string, password: string): Promise<User | null>;
  
  // Progress methods
  getProgress(userId: number): Promise<StudentProgress | undefined>;
  upsertProgress(progress: Partial<StudentProgress> & { userId: number }): Promise<StudentProgress>;
  deleteProgress(userId: number): Promise<void>;
  
  // Class methods
  createClass(classData: Omit<Class, "id" | "createdAt">): Promise<Class>;
  getClassesByTeacher(teacherId: number): Promise<Class[]>;
  getClassByCode(classCode: string): Promise<Class | undefined>;
  updateClass(id: number, updates: Partial<Omit<Class, "id" | "createdAt" | "teacherId">>): Promise<Class | undefined>;
  deleteClass(id: number): Promise<void>;
  addStudentToClass(classId: number, studentId: number): Promise<void>;
  removeStudentFromClass(classId: number, studentId: number): Promise<void>;
  getClassStudents(classId: number): Promise<User[]>;
  
  // Exam methods
  saveExamResult(result: Omit<ExamResult, "id" | "completedAt">): Promise<ExamResult>;
  getExamResults(userId: number): Promise<ExamResult[]>;
  deleteExamResult(id: number): Promise<void>;
  
  // Leaderboard methods
  getLeaderboard(): Promise<any[]>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: number): Promise<User | undefined> {
    const result = await db.select().from(schema.users).where(eq(schema.users.id, id));
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await db.select().from(schema.users).where(eq(schema.users.username, username));
    return result[0];
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const hashedPassword = await bcrypt.hash(insertUser.password, SALT_ROUNDS);
    
    // Generate a unique call sign for students
    let callSign: string | undefined;
    if (insertUser.role === 'student' || !insertUser.role) {
      let attempts = 0;
      const maxAttempts = 10;
      
      while (attempts < maxAttempts) {
        const potentialCallSign = generateCallSign();
        // Check if this call sign already exists
        const existing = await db.select().from(schema.users).where(eq(schema.users.callSign, potentialCallSign));
        if (existing.length === 0) {
          callSign = potentialCallSign;
          break;
        }
        attempts++;
      }
    }
    
    const result = await db.insert(schema.users).values({
      ...insertUser,
      password: hashedPassword,
      callSign,
    }).returning();
    return result[0];
  }

  async updateUser(id: number, updates: Partial<Omit<User, "id" | "createdAt">>): Promise<User | undefined> {
    const updateData = { ...updates };
    if (updateData.password) {
      updateData.password = await bcrypt.hash(updateData.password, SALT_ROUNDS);
    }
    const result = await db.update(schema.users).set(updateData).where(eq(schema.users.id, id)).returning();
    return result[0];
  }

  async deleteUser(id: number): Promise<void> {
    await db.delete(schema.users).where(eq(schema.users.id, id));
  }

  async verifyPassword(username: string, password: string): Promise<User | null> {
    const user = await this.getUserByUsername(username);
    if (!user) return null;
    
    const isValid = await bcrypt.compare(password, user.password);
    return isValid ? user : null;
  }

  async getProgress(userId: number): Promise<StudentProgress | undefined> {
    const result = await db.select().from(schema.studentProgress).where(eq(schema.studentProgress.userId, userId));
    return result[0];
  }

  async upsertProgress(progress: Partial<StudentProgress> & { userId: number }): Promise<StudentProgress> {
    const existing = await this.getProgress(progress.userId);
    
    if (existing) {
      const result = await db
        .update(schema.studentProgress)
        .set({ ...progress, updatedAt: new Date() })
        .where(eq(schema.studentProgress.userId, progress.userId))
        .returning();
      return result[0];
    } else {
      const result = await db
        .insert(schema.studentProgress)
        .values({
          userId: progress.userId,
          xp: progress.xp || 0,
          level: progress.level || 1,
          rank: progress.rank || "Signal Scout",
          unlockedStations: progress.unlockedStations || ["station0"],
          completedLessons: progress.completedLessons || [],
          earnedBadges: progress.earnedBadges || [],
          quizScores: progress.quizScores || {},
          miniGameStats: progress.miniGameStats || {},
        })
        .returning();
      return result[0];
    }
  }

  async deleteProgress(userId: number): Promise<void> {
    await db.delete(schema.studentProgress).where(eq(schema.studentProgress.userId, userId));
  }

  async createClass(classData: Omit<Class, "id" | "createdAt">): Promise<Class> {
    const result = await db.insert(schema.classes).values(classData).returning();
    return result[0];
  }

  async getClassesByTeacher(teacherId: number): Promise<Class[]> {
    return await db.select().from(schema.classes).where(eq(schema.classes.teacherId, teacherId));
  }

  async getClassByCode(classCode: string): Promise<Class | undefined> {
    const result = await db.select().from(schema.classes).where(eq(schema.classes.classCode, classCode));
    return result[0];
  }

  async updateClass(id: number, updates: Partial<Omit<Class, "id" | "createdAt" | "teacherId">>): Promise<Class | undefined> {
    const result = await db.update(schema.classes).set(updates).where(eq(schema.classes.id, id)).returning();
    return result[0];
  }

  async deleteClass(id: number): Promise<void> {
    // Delete related class students first
    await db.delete(schema.classStudents).where(eq(schema.classStudents.classId, id));
    // Then delete the class
    await db.delete(schema.classes).where(eq(schema.classes.id, id));
  }

  async addStudentToClass(classId: number, studentId: number): Promise<void> {
    await db.insert(schema.classStudents).values({ classId, studentId });
  }

  async removeStudentFromClass(classId: number, studentId: number): Promise<void> {
    await db.delete(schema.classStudents)
      .where(and(
        eq(schema.classStudents.classId, classId),
        eq(schema.classStudents.studentId, studentId)
      ));
  }

  async getClassStudents(classId: number): Promise<User[]> {
    const result = await db
      .select({ user: schema.users })
      .from(schema.classStudents)
      .innerJoin(schema.users, eq(schema.classStudents.studentId, schema.users.id))
      .where(eq(schema.classStudents.classId, classId));
    
    return result.map(r => r.user);
  }

  async saveExamResult(result: Omit<ExamResult, "id" | "completedAt">): Promise<ExamResult> {
    const saved = await db.insert(schema.examResults).values(result).returning();
    return saved[0];
  }

  async getExamResults(userId: number): Promise<ExamResult[]> {
    return await db.select().from(schema.examResults).where(eq(schema.examResults.userId, userId));
  }

  async deleteExamResult(id: number): Promise<void> {
    await db.delete(schema.examResults).where(eq(schema.examResults.id, id));
  }

  async getLeaderboard(): Promise<any[]> {
    // Get all students with their progress
    const studentsWithProgress = await db
      .select({
        user: schema.users,
        progress: schema.studentProgress,
      })
      .from(schema.users)
      .leftJoin(schema.studentProgress, eq(schema.users.id, schema.studentProgress.userId))
      .where(eq(schema.users.role, 'student'));

    // Get exam results for each student
    const leaderboard = await Promise.all(
      studentsWithProgress.map(async ({ user, progress }) => {
        const examResults = await this.getExamResults(user.id);
        const passedExams = examResults.filter(r => r.passed).length;
        const bestScore = examResults.length > 0 
          ? Math.max(...examResults.map(r => r.percentage))
          : 0;

        return {
          callSign: user.callSign || 'N/A',
          username: user.username,
          xp: progress?.xp || 0,
          level: progress?.level || 1,
          rank: progress?.rank || 'Signal Scout',
          examsPassed: passedExams,
          bestExamScore: bestScore,
        };
      })
    );

    return leaderboard;
  }
}

export const storage = new DatabaseStorage();
