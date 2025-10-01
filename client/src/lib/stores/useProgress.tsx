import { create } from "zustand";
import { checkAndAwardBadges } from "../utils/badgeChecker";

interface ProgressState {
  xp: number;
  level: number;
  rank: string;
  unlockedStations: string[];
  completedLessons: string[];
  earnedBadges: string[];
  quizScores: { [key: string]: number };
  miniGameStats: { [key: string]: number };
  
  addXP: (amount: number) => void;
  unlockStation: (stationId: string) => void;
  completeLesson: (lessonId: string) => void;
  earnBadge: (badgeId: string) => void;
  setQuizScore: (quizId: string, score: number) => void;
  incrementMiniGameStat: (gameId: string) => void;
  loadProgress: () => Promise<void>;
  saveProgress: () => Promise<void>;
}

const RANKS = [
  { level: 1, name: "Signal Scout", xpRequired: 0 },
  { level: 2, name: "Wave Walker", xpRequired: 100 },
  { level: 3, name: "Circuit Apprentice", xpRequired: 300 },
  { level: 4, name: "Frequency Adept", xpRequired: 600 },
  { level: 5, name: "Radio Sage", xpRequired: 1000 },
  { level: 6, name: "Frequency Mage", xpRequired: 1500 },
  { level: 7, name: "Master of the Airwaves", xpRequired: 2500 },
];

export const useProgress = create<ProgressState>((set, get) => ({
  xp: 0,
  level: 1,
  rank: "Signal Scout",
  unlockedStations: ["station0"], // Introduction Portal always unlocked first
  completedLessons: [],
  earnedBadges: [],
  quizScores: {},
  miniGameStats: {},
  
  addXP: (amount) => {
    const state = get();
    const newXP = state.xp + amount;
    
    // Calculate new level and rank
    let newLevel = state.level;
    let newRank = state.rank;
    
    for (let i = RANKS.length - 1; i >= 0; i--) {
      if (newXP >= RANKS[i].xpRequired) {
        newLevel = RANKS[i].level;
        newRank = RANKS[i].name;
        break;
      }
    }
    
    set({ xp: newXP, level: newLevel, rank: newRank });
    get().saveProgress();
    
    // Check for new badges
    checkAndAwardBadges(get(), get().earnBadge);
  },
  
  unlockStation: (stationId) => {
    const state = get();
    if (!state.unlockedStations.includes(stationId)) {
      set({ unlockedStations: [...state.unlockedStations, stationId] });
      get().saveProgress();
    }
  },
  
  completeLesson: (lessonId) => {
    const state = get();
    if (!state.completedLessons.includes(lessonId)) {
      set({ completedLessons: [...state.completedLessons, lessonId] });
      get().saveProgress();
      
      // Check for new badges
      checkAndAwardBadges(get(), get().earnBadge);
    }
  },
  
  earnBadge: (badgeId) => {
    const state = get();
    if (!state.earnedBadges.includes(badgeId)) {
      set({ earnedBadges: [...state.earnedBadges, badgeId] });
      get().saveProgress();
    }
  },
  
  setQuizScore: (quizId, score) => {
    const state = get();
    set({ 
      quizScores: { 
        ...state.quizScores, 
        [quizId]: Math.max(state.quizScores[quizId] || 0, score) 
      } 
    });
    get().saveProgress();
    
    // Check for new badges
    checkAndAwardBadges(get(), get().earnBadge);
  },
  
  incrementMiniGameStat: (gameId) => {
    const state = get();
    const newCount = (state.miniGameStats[gameId] || 0) + 1;
    set({ 
      miniGameStats: { 
        ...state.miniGameStats, 
        [gameId]: newCount 
      } 
    });
    get().saveProgress();
    
    // Check for new badges
    checkAndAwardBadges(get(), get().earnBadge);
  },
  
  loadProgress: async () => {
    try {
      const response = await fetch("/api/progress");
      if (response.ok) {
        const data = await response.json();
        if (data.progress) {
          set({
            xp: data.progress.xp,
            level: data.progress.level,
            rank: data.progress.rank,
            unlockedStations: data.progress.unlockedStations,
            completedLessons: data.progress.completedLessons,
            earnedBadges: data.progress.earnedBadges,
            quizScores: data.progress.quizScores || {},
            miniGameStats: data.progress.miniGameStats || {},
          });
        }
      }
    } catch (error) {
      console.error("Failed to load progress:", error);
    }
  },
  
  saveProgress: async () => {
    const state = get();
    try {
      await fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          xp: state.xp,
          level: state.level,
          rank: state.rank,
          unlockedStations: state.unlockedStations,
          completedLessons: state.completedLessons,
          earnedBadges: state.earnedBadges,
          quizScores: state.quizScores,
          miniGameStats: state.miniGameStats,
        }),
      });
    } catch (error) {
      console.error("Failed to save progress:", error);
    }
  },
}));
