import { badges } from "../../data/badges";
import { lessons } from "../../data/lessons";

interface ProgressState {
  xp: number;
  completedLessons: string[];
  earnedBadges: string[];
  quizScores: { [key: string]: number };
  miniGameStats: { [key: string]: number };
}

export function checkAndAwardBadges(
  progress: ProgressState,
  earnBadge: (badgeId: string) => void
): string[] {
  const newBadges: string[] = [];

  badges.forEach((badge) => {
    // Skip if already earned
    if (progress.earnedBadges.includes(badge.id)) {
      return;
    }

    let shouldAward = false;

    switch (badge.requirement.type) {
      case "xp":
        if (progress.xp >= (badge.requirement.value as number)) {
          shouldAward = true;
        }
        break;

      case "lessons":
        if (typeof badge.requirement.value === "number") {
          // Check if completed X number of lessons
          if (progress.completedLessons.length >= badge.requirement.value) {
            shouldAward = true;
          }
        } else {
          // Check if all lessons from a station are completed
          const stationId = badge.requirement.value as string;
          const stationLessons = lessons.filter(l => l.stationId === stationId);
          const completedStationLessons = stationLessons.filter(l =>
            progress.completedLessons.includes(l.id)
          );
          if (completedStationLessons.length === stationLessons.length && stationLessons.length > 0) {
            shouldAward = true;
          }
        }
        break;

      case "quiz":
        // Check if any quiz score meets or exceeds the requirement
        const requiredScore = badge.requirement.value as number;
        const hasQualifyingScore = Object.values(progress.quizScores).some(
          score => score >= requiredScore
        );
        if (hasQualifyingScore) {
          shouldAward = true;
        }
        break;

      case "minigame":
        // Check mini-game specific stats
        const gameId = badge.requirement.value as string;
        const gameStats = progress.miniGameStats[gameId] || 0;
        
        // Badge requirements for mini-games
        if (badge.id === "frequency_wizard" && gameStats > 0) {
          // Awarded by FrequencyMatch directly for 100% accuracy
          shouldAward = false;
        } else if (badge.id === "circuit_architect" && gameStats >= 5) {
          shouldAward = true;
        } else if (badge.id === "callsign_guru" && gameStats >= 10) {
          shouldAward = true;
        }
        break;
    }

    if (shouldAward) {
      earnBadge(badge.id);
      newBadges.push(badge.id);
    }
  });

  return newBadges;
}
