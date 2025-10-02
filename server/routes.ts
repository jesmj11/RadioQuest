import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { passport } from "./auth";
import type { User } from "@shared/schema";

interface AuthRequest extends Request {
  user?: User;
}

function requireAuth(req: AuthRequest, res: Response, next: NextFunction) {
  if (req.isAuthenticated()) {
    return next();
  }
  res.status(401).json({ message: "Unauthorized" });
}

export async function registerRoutes(app: Express): Promise<Server> {
  
  app.post("/api/auth/signup", async (req, res) => {
    try {
      const { username, email, password, role } = req.body;
      
      if (!username || !password) {
        return res.status(400).json({ message: "Username and password are required" });
      }

      const existingUser = await storage.getUserByUsername(username);
      if (existingUser) {
        return res.status(400).json({ message: "Username already exists" });
      }

      const user = await storage.createUser({
        username,
        email: email || null,
        password,
        role: role || "student",
      });

      await storage.upsertProgress({ userId: user.id });

      req.login(user, (err) => {
        if (err) {
          return res.status(500).json({ message: "Error logging in after signup" });
        }
        const { password: _, ...userWithoutPassword } = user;
        res.json({ user: userWithoutPassword });
      });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/auth/login", 
    passport.authenticate("local"),
    (req: AuthRequest, res) => {
      if (req.user) {
        const { password: _, ...userWithoutPassword } = req.user;
        res.json({ user: userWithoutPassword });
      } else {
        res.status(401).json({ message: "Authentication failed" });
      }
    }
  );

  app.post("/api/auth/logout", (req, res) => {
    req.logout((err) => {
      if (err) {
        return res.status(500).json({ message: "Error logging out" });
      }
      res.json({ message: "Logged out successfully" });
    });
  });

  app.get("/api/auth/me", requireAuth, (req: AuthRequest, res) => {
    if (req.user) {
      const { password: _, ...userWithoutPassword } = req.user;
      res.json({ user: userWithoutPassword });
    }
  });

  app.get("/api/progress", requireAuth, async (req: AuthRequest, res) => {
    try {
      const progress = await storage.getProgress(req.user!.id);
      res.json({ progress: progress || null });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/progress", requireAuth, async (req: AuthRequest, res) => {
    try {
      const progress = await storage.upsertProgress({
        userId: req.user!.id,
        ...req.body,
      });
      res.json({ progress });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/exam-results", requireAuth, async (req: AuthRequest, res) => {
    try {
      const result = await storage.saveExamResult({
        userId: req.user!.id,
        ...req.body,
      });
      res.json({ result });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/leaderboard", async (req, res) => {
    try {
      const leaderboard = await storage.getLeaderboard();
      res.json(leaderboard);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
