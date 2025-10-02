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
    id: "station0",
    name: "Introduction Portal",
    description: "Start your journey! Learn how the course works and prepare for your FCC Technician exam.",
    position: [0, 0, 3],
    color: "#06b6d4",
    lessons: ["intro1", "intro2", "intro3"],
    miniGame: "quiz",
    unlockRequirement: 0,
  },
  {
    id: "station1",
    name: "Tower of Radio Waves",
    description: "Learn the fundamentals of electromagnetic waves and how radio signals travel through space.",
    position: [-6, 0, -2],
    color: "#3b82f6",
    lessons: ["waves1", "waves2", "waves3", "waves4", "waves5", "waves6", "waves7"],
    miniGame: "frequency",
    unlockRequirement: 100,
  },
  {
    id: "station2",
    name: "Circuit Sanctuary",
    description: "Master the basics of electrical circuits, components, and how they work together.",
    position: [6, 0, -7],
    color: "#8b5cf6",
    lessons: ["circuit1", "circuit2", "circuit3", "circuit4", "circuit5", "circuit6", "circuit7", "circuit8", "circuit9"],
    miniGame: "circuit",
    unlockRequirement: 300,
  },
  {
    id: "station3",
    name: "Operating Chamber",
    description: "Learn how to operate your radio, make contacts, and use proper procedures.",
    position: [-6, 0, -12],
    color: "#f59e0b",
    lessons: ["operating1", "operating2", "operating3", "operating4"],
    miniGame: "callsign",
    unlockRequirement: 500,
  },
  {
    id: "station4",
    name: "Safety Fortress",
    description: "Understand critical safety procedures for working with radio equipment and electricity.",
    position: [6, 0, -12],
    color: "#10b981",
    lessons: ["safety1", "safety2", "safety3"],
    miniGame: "quiz",
    unlockRequirement: 750,
  },
  {
    id: "station45",
    name: "Activity Hub",
    description: "Discover exciting things to do with your ham radio license!",
    position: [0, 0, -9],
    color: "#14b8a6",
    lessons: ["activities1", "activities2", "activities3"],
    miniGame: "quiz",
    unlockRequirement: 1000,
  },
  {
    id: "station5",
    name: "Regulation Spire",
    description: "Master FCC regulations, license requirements, and legal operating guidelines.",
    position: [-6, 0, -17],
    color: "#ef4444",
    lessons: ["regulation1", "regulation2", "regulation3"],
    miniGame: "quiz",
    unlockRequirement: 1250,
  },
  {
    id: "station6",
    name: "Grand Examination Hall",
    description: "Practice with real FCC Technician exam questions and prepare for certification.",
    position: [0, 0, -22],
    color: "#a855f7",
    lessons: ["exam1", "exam2"],
    miniGame: "quiz",
    unlockRequirement: 1600,
  },
];
