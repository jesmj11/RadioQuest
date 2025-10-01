export interface Station {
  id: string;
  name: string;
  description: string;
  position: [number, number, number];
  color: string;
  lessons: string[];
  miniGame: "frequency" | "circuit" | "callsign" | "quiz";
  unlockRequirement: number; // XP required to unlock
}

export const stations: Station[] = [
  {
    id: "station1",
    name: "Tower of Radio Waves",
    description: "Learn the fundamentals of electromagnetic waves and how radio signals travel through space.",
    position: [0, 0, 0],
    color: "#3b82f6",
    lessons: ["waves1", "waves2", "waves3"],
    miniGame: "frequency",
    unlockRequirement: 0,
  },
  {
    id: "station2",
    name: "Circuit Sanctuary",
    description: "Master the basics of electrical circuits, components, and how they work together.",
    position: [8, 0, -5],
    color: "#8b5cf6",
    lessons: ["circuit1", "circuit2", "circuit3"],
    miniGame: "circuit",
    unlockRequirement: 150,
  },
  {
    id: "station3",
    name: "Safety Fortress",
    description: "Understand critical safety procedures for working with radio equipment and electricity.",
    position: [-8, 0, -5],
    color: "#10b981",
    lessons: ["safety1", "safety2", "safety3"],
    miniGame: "quiz",
    unlockRequirement: 350,
  },
  {
    id: "station4",
    name: "Operating Chamber",
    description: "Learn proper operating procedures, etiquette, and call sign conventions.",
    position: [8, 0, -12],
    color: "#f59e0b",
    lessons: ["operating1", "operating2", "operating3"],
    miniGame: "callsign",
    unlockRequirement: 650,
  },
  {
    id: "station5",
    name: "Regulation Spire",
    description: "Master FCC regulations, license requirements, and legal operating guidelines.",
    position: [-8, 0, -12],
    color: "#ef4444",
    lessons: ["regulation1", "regulation2", "regulation3"],
    miniGame: "quiz",
    unlockRequirement: 1050,
  },
  {
    id: "station6",
    name: "Grand Examination Hall",
    description: "Practice with real FCC Technician exam questions and prepare for certification.",
    position: [0, 0, -20],
    color: "#a855f7",
    lessons: ["exam1", "exam2"],
    miniGame: "quiz",
    unlockRequirement: 1600,
  },
];
