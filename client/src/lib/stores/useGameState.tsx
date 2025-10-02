import { create } from "zustand";

export type GamePhase = "menu" | "worldmap" | "lesson" | "minigame" | "practice" | "exam" | "leaderboard";
export type MiniGameType = "frequency" | "circuit" | "callsign" | "quiz" | null;

interface GameState {
  gamePhase: GamePhase;
  currentStation: string | null;
  currentMiniGame: MiniGameType;
  showLeaderboard: boolean;
  
  setGamePhase: (phase: GamePhase) => void;
  setCurrentStation: (stationId: string | null) => void;
  setCurrentMiniGame: (game: MiniGameType) => void;
  setShowLeaderboard: (show: boolean) => void;
  startGame: () => void;
  startExam: () => void;
  returnToWorldMap: () => void;
}

export const useGameState = create<GameState>((set) => ({
  gamePhase: "menu",
  currentStation: null,
  currentMiniGame: null,
  showLeaderboard: false,
  
  setGamePhase: (phase) => set({ gamePhase: phase }),
  
  setCurrentStation: (stationId) => set({ currentStation: stationId }),
  
  setCurrentMiniGame: (game) => set({ currentMiniGame: game }),
  
  setShowLeaderboard: (show) => set({ showLeaderboard: show }),
  
  startGame: () => set({ gamePhase: "worldmap" }),
  
  startExam: () => set({ gamePhase: "exam" }),
  
  returnToWorldMap: () => set({ 
    gamePhase: "worldmap", 
    currentStation: null,
    currentMiniGame: null,
    showLeaderboard: false
  }),
}));
