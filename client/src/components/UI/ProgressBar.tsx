import { useProgress } from "../../lib/stores/useProgress";
import { useGameState } from "../../lib/stores/useGameState";
import { Card } from "../ui/card";
import { Progress } from "../ui/progress";
import { Button } from "../ui/button";
import { Star, Trophy, Target } from "lucide-react";

export default function ProgressBar() {
  const { xp, level, rank } = useProgress();
  const { setShowLeaderboard, startExam } = useGameState();

  const RANKS = [
    { level: 1, name: "Signal Scout", xpRequired: 0 },
    { level: 2, name: "Wave Walker", xpRequired: 100 },
    { level: 3, name: "Circuit Apprentice", xpRequired: 300 },
    { level: 4, name: "Frequency Adept", xpRequired: 600 },
    { level: 5, name: "Radio Sage", xpRequired: 1000 },
    { level: 6, name: "Frequency Mage", xpRequired: 1500 },
    { level: 7, name: "Master of the Airwaves", xpRequired: 2500 },
  ];

  const currentRank = RANKS.find(r => r.level === level) || RANKS[0];
  const nextRank = RANKS.find(r => r.level === level + 1);
  
  const progressToNext = nextRank 
    ? ((xp - currentRank.xpRequired) / (nextRank.xpRequired - currentRank.xpRequired)) * 100
    : 100;

  return (
    <>
      <Card className="absolute top-4 left-4 bg-gray-900/90 border-purple-500/30 backdrop-blur-sm p-4 min-w-80 z-10">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Star className="text-amber-400" size={20} />
              <span className="font-bold text-purple-300">Level {level}</span>
            </div>
            <span className="text-sm text-gray-400">{xp} XP</span>
          </div>
          
          <div className="text-sm font-semibold text-purple-400">{rank}</div>
          
          {nextRank && (
            <>
              <Progress value={progressToNext} className="h-2" />
              <div className="text-xs text-gray-400 text-right">
                {nextRank.xpRequired - xp} XP to {nextRank.name}
              </div>
            </>
          )}
        </div>
      </Card>

      {/* Leaderboard and Practice Exam buttons */}
      <div className="absolute top-4 right-4 flex gap-2 z-10">
        <Button
          onClick={() => setShowLeaderboard(true)}
          className="bg-amber-600 hover:bg-amber-700 shadow-lg"
          size="sm"
        >
          <Trophy size={16} className="mr-2" />
          Leaderboard
        </Button>
        <Button
          onClick={startExam}
          className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 shadow-lg"
          size="sm"
        >
          <Target size={16} className="mr-2" />
          Practice Exam
        </Button>
      </div>
    </>
  );
}
