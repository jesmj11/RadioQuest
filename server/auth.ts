import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import { storage } from "./storage";
import type { User } from "@shared/schema";
import type { Express } from "express";

passport.use(
  new LocalStrategy(async (username, password, done) => {
    try {
      const user = await storage.verifyPassword(username, password);
      if (!user) {
        return done(null, false, { message: "Incorrect username or password" });
      }
      return done(null, user);
    } catch (err) {
      return done(err);
    }
  })
);

passport.serializeUser((user, done) => {
  done(null, (user as User).id);
});

passport.deserializeUser(async (id: number, done) => {
  try {
    const user = await storage.getUser(id);
    done(null, user);
  } catch (err) {
    done(err);
  }
});

export function setupAuth(app: Express) {
  app.use(passport.initialize());
  app.use(passport.session());
}

export { passport };
