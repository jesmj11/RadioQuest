import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card } from "../ui/card";
import { Trophy, Medal, Zap, Target, X } from "lucide-react";
import { Button } from "../ui/button";

interface LeaderboardEntry {
  callSign: string;
  username: string;
  xp: number;
  level: number;
  rank: string;
  examsPassed: number;
  bestExamScore: number;
}

interface LeaderboardProps {
  onClose: () => void;
}

export default function Leaderboard({ onClose }: LeaderboardProps) {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [sortBy, setSortBy] = useState<'xp' | 'exams'>('xp');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const fetchLeaderboard = async () => {
    try {
      const response = await fetch('/api/leaderboard');
      if (response.ok) {
        const data = await response.json();
        setLeaderboard(data);
      }
    } catch (error) {
      console.error('Failed to fetch leaderboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const sortedLeaderboard = [...leaderboard].sort((a, b) => {
    if (sortBy === 'xp') {
      return b.xp - a.xp;
    } else {
      // Sort by exams passed, then by best score
      if (b.examsPassed !== a.examsPassed) {
        return b.examsPassed - a.examsPassed;
      }
      return b.bestExamScore - a.bestExamScore;
    }
  });

  const getMedalIcon = (position: number) => {
    switch (position) {
      case 0:
        return <Trophy className="text-amber-400" size={24} />;
      case 1:
        return <Medal className="text-gray-300" size={24} />;
      case 2:
        return <Medal className="text-orange-600" size={24} />;
      default:
        return <div className="w-6 h-6 flex items-center justify-center text-gray-500 font-bold">#{position + 1}</div>;
    }
  };

  const getPositionStyle = (position: number) => {
    switch (position) {
      case 0:
        return "bg-gradient-to-r from-amber-900/40 to-yellow-900/40 border-amber-500/50";
      case 1:
        return "bg-gradient-to-r from-gray-800/40 to-gray-700/40 border-gray-400/50";
      case 2:
        return "bg-gradient-to-r from-orange-900/40 to-orange-800/40 border-orange-600/50";
      default:
        return "bg-gray-800/30 border-gray-700/30";
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto"
      >
        <Card className="bg-gray-900/95 border-purple-500/30 p-6">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-3">
              <Trophy className="text-amber-400" size={32} />
              <h1 className="text-3xl font-bold text-purple-300">Leaderboard</h1>
            </div>
            <Button
              onClick={onClose}
              variant="ghost"
              size="sm"
              className="text-gray-400 hover:text-white"
            >
              <X size={24} />
            </Button>
          </div>

          {/* Sort Toggle */}
          <div className="flex gap-2 mb-6">
            <Button
              onClick={() => setSortBy('xp')}
              variant={sortBy === 'xp' ? 'default' : 'outline'}
              className={sortBy === 'xp' 
                ? 'bg-purple-600 hover:bg-purple-700' 
                : 'border-purple-500/30 text-purple-300'}
            >
              <Zap size={16} className="mr-2" />
              Top XP
            </Button>
            <Button
              onClick={() => setSortBy('exams')}
              variant={sortBy === 'exams' ? 'default' : 'outline'}
              className={sortBy === 'exams' 
                ? 'bg-purple-600 hover:bg-purple-700' 
                : 'border-purple-500/30 text-purple-300'}
            >
              <Target size={16} className="mr-2" />
              Exam Masters
            </Button>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="text-center py-12 text-gray-400">
              Loading rankings...
            </div>
          )}

          {/* Empty State */}
          {!loading && sortedLeaderboard.length === 0 && (
            <div className="text-center py-12 text-gray-400">
              No students yet. Be the first to start learning!
            </div>
          )}

          {/* Leaderboard List */}
          {!loading && sortedLeaderboard.length > 0 && (
            <div className="space-y-3">
              {sortedLeaderboard.map((entry, index) => (
                <motion.div
                  key={entry.callSign}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className={`p-4 border-2 ${getPositionStyle(index)}`}>
                    <div className="flex items-center gap-4">
                      {/* Position Medal */}
                      <div className="flex-shrink-0">
                        {getMedalIcon(index)}
                      </div>

                      {/* Call Sign & Username */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold text-cyan-400 text-lg">
                            {entry.callSign}
                          </span>
                          <span className="text-gray-500 text-sm">
                            {entry.username}
                          </span>
                        </div>
                        <div className="text-sm text-purple-400">
                          {entry.rank}
                        </div>
                      </div>

                      {/* Stats */}
                      <div className="flex gap-6 text-right">
                        <div>
                          <div className="text-xs text-gray-400">Level</div>
                          <div className="text-lg font-bold text-purple-300">
                            {entry.level}
                          </div>
                        </div>
                        <div>
                          <div className="text-xs text-gray-400">XP</div>
                          <div className="text-lg font-bold text-amber-400">
                            {entry.xp.toLocaleString()}
                          </div>
                        </div>
                        {sortBy === 'exams' && (
                          <>
                            <div>
                              <div className="text-xs text-gray-400">Passed</div>
                              <div className="text-lg font-bold text-green-400">
                                {entry.examsPassed}
                              </div>
                            </div>
                            <div>
                              <div className="text-xs text-gray-400">Best</div>
                              <div className="text-lg font-bold text-blue-400">
                                {entry.bestExamScore}%
                              </div>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}

          {/* Footer */}
          <div className="mt-6 text-center text-sm text-gray-400">
            Compete with fellow Radio Wizards and climb to the top! 🚀
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
