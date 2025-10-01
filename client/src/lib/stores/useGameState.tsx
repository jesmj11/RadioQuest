import { create } from "zustand";

export type GamePhase = "menu" | "worldmap" | "lesson" | "minigame" | "practice";
export type MiniGameType = "frequency" | "circuit" | "callsign" | "quiz" | null;

interface GameState {
  gamePhase: GamePhase;
  currentStation: string | null;
  currentMiniGame: MiniGameType;
  
  setGamePhase: (phase: GamePhase) => void;
  setCurrentStation: (stationId: string | null) => void;
  setCurrentMiniGame: (game: MiniGameType) => void;
  startGame: () => void;
  returnToWorldMap: () => void;
}

export const useGameState = create<GameState>((set) => ({
  gamePhase: "menu",
  currentStation: null,
  currentMiniGame: null,
  
  setGamePhase: (phase) => set({ gamePhase: phase }),
  
  setCurrentStation: (stationId) => set({ currentStation: stationId }),
  
  setCurrentMiniGame: (game) => set({ currentMiniGame: game }),
  
  startGame: () => set({ gamePhase: "worldmap" }),
  
  returnToWorldMap: () => set({ 
    gamePhase: "worldmap", 
    currentStation: null,
    currentMiniGame: null 
  }),
}));
