export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  requirement: {
    type: "xp" | "lessons" | "minigame" | "quiz";
    value: number | string;
  };
}

export const badges: Badge[] = [
  {
    id: "first_steps",
    name: "First Steps",
    description: "Complete your first lesson",
    icon: "⭐",
    requirement: { type: "lessons", value: 1 }
  },
  {
    id: "wave_walker",
    name: "Wave Walker",
    description: "Master all Radio Wave lessons",
    icon: "📡",
    requirement: { type: "lessons", value: "station1" }
  },
  {
    id: "circuit_scholar",
    name: "Circuit Scholar",
    description: "Master all Circuit lessons",
    icon: "⚡",
    requirement: { type: "lessons", value: "station2" }
  },
  {
    id: "safety_champion",
    name: "Safety Champion",
    description: "Master all Safety lessons",
    icon: "🛡️",
    requirement: { type: "lessons", value: "station3" }
  },
  {
    id: "operator_ace",
    name: "Operator Ace",
    description: "Master all Operating lessons",
    icon: "🎙️",
    requirement: { type: "lessons", value: "station4" }
  },
  {
    id: "regulation_master",
    name: "Regulation Master",
    description: "Master all Regulation lessons",
    icon: "📚",
    requirement: { type: "lessons", value: "station5" }
  },
  {
    id: "frequency_wizard",
    name: "Frequency Wizard",
    description: "Score 100% on Frequency Match",
    icon: "🎵",
    requirement: { type: "minigame", value: "frequency" }
  },
  {
    id: "circuit_architect",
    name: "Circuit Architect",
    description: "Build perfect circuits 5 times",
    icon: "🔧",
    requirement: { type: "minigame", value: "circuit" }
  },
  {
    id: "callsign_guru",
    name: "Callsign Guru",
    description: "Perfect score on Call Sign Memory",
    icon: "📻",
    requirement: { type: "minigame", value: "callsign" }
  },
  {
    id: "quiz_master",
    name: "Quiz Master",
    description: "Score 90% or higher on any quiz",
    icon: "🏆",
    requirement: { type: "quiz", value: 90 }
  },
  {
    id: "exam_ready",
    name: "Exam Ready",
    description: "Score 80% on practice exam",
    icon: "🎓",
    requirement: { type: "quiz", value: 80 }
  },
  {
    id: "grand_master",
    name: "Grand Master",
    description: "Reach level 7 - Master of the Airwaves",
    icon: "👑",
    requirement: { type: "xp", value: 2500 }
  }
];
