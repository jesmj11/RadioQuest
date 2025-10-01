import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGameState } from "../../lib/stores/useGameState";
import { useProgress } from "../../lib/stores/useProgress";
import { stations } from "../../data/stations";
import { lessons } from "../../data/lessons";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Progress } from "../ui/progress";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";

export default function StationLesson() {
  const { currentStation, returnToWorldMap, setGamePhase, setCurrentMiniGame } = useGameState();
  const { addXP, completeLesson, completedLessons, unlockStation } = useProgress();
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);

  const station = stations.find(s => s.id === currentStation);
  const stationLessons = lessons.filter(l => l.stationId === currentStation);
  const currentLesson = stationLessons[currentLessonIndex];

  if (!station || !currentLesson) return null;

  const isLessonComplete = completedLessons.includes(currentLesson.id);
  const progress = ((currentLessonIndex + 1) / stationLessons.length) * 100;

  const handleComplete = () => {
    if (!isLessonComplete) {
      completeLesson(currentLesson.id);
      addXP(currentLesson.xpReward);
    }

    if (currentLessonIndex < stationLessons.length - 1) {
      setCurrentLessonIndex(currentLessonIndex + 1);
    } else {
      // All lessons complete - unlock next station
      const currentStationIndex = stations.findIndex(s => s.id === currentStation);
      if (currentStationIndex < stations.length - 1) {
        unlockStation(stations[currentStationIndex + 1].id);
      }
      // Start mini-game
      setCurrentMiniGame(station.miniGame);
      setGamePhase("minigame");
    }
  };

  return (
    <div className="w-full h-full flex items-center justify-center p-4" style={{
      background: 'linear-gradient(to bottom, #0a0e27 0%, #1a1f3a 100%)'
    }}>
      <Card className="max-w-4xl w-full bg-gray-900/95 border-purple-500/30 backdrop-blur-sm">
        <div className="p-6 space-y-6">
          {/* Header */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Button
                variant="ghost"
                onClick={returnToWorldMap}
                className="text-purple-400 hover:text-purple-300"
              >
                <ChevronLeft className="mr-2" /> Back to Map
              </Button>
              <div className="text-sm text-gray-400">
                Lesson {currentLessonIndex + 1} of {stationLessons.length}
              </div>
            </div>
            <h2 className="text-3xl font-bold" style={{ color: station.color }}>
              {station.name}
            </h2>
            <Progress value={progress} className="h-2" />
          </div>

          {/* Lesson Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentLesson.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-4"
            >
              <h3 className="text-2xl font-semibold text-purple-300">
                {currentLesson.title}
              </h3>

              {currentLesson.diagram && (
                <div className="bg-gray-800/50 p-6 rounded-lg border border-purple-500/20">
                  <pre className="text-xl text-center text-blue-300 font-mono">
                    {currentLesson.diagram}
                  </pre>
                </div>
              )}

              <div className="space-y-3">
                {currentLesson.content.map((paragraph, index) => (
                  <motion.p
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="text-gray-300 leading-relaxed"
                  >
                    {paragraph}
                  </motion.p>
                ))}
              </div>

              {currentLesson.circuitKitMission && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 }}
                  className="bg-gradient-to-r from-amber-900/30 to-orange-900/30 p-4 rounded-lg border border-amber-500/30"
                >
                  <div className="flex items-start gap-3">
                    <Sparkles className="text-amber-400 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="text-amber-300 font-semibold mb-2">Circuit Whiz Kit Mission</h4>
                      <p className="text-gray-300 text-sm">{currentLesson.circuitKitMission}</p>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* XP Reward */}
              <div className="flex items-center justify-between bg-purple-900/20 p-4 rounded-lg border border-purple-500/20">
                <div className="text-purple-300">
                  {isLessonComplete ? "Lesson completed!" : "Complete this lesson to earn:"}
                </div>
                <div className="text-2xl font-bold text-purple-400">
                  +{currentLesson.xpReward} XP
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex justify-between items-center pt-4">
            <Button
              variant="outline"
              onClick={() => setCurrentLessonIndex(Math.max(0, currentLessonIndex - 1))}
              disabled={currentLessonIndex === 0}
              className="border-purple-500/30 text-purple-300"
            >
              <ChevronLeft className="mr-2" /> Previous
            </Button>

            <Button
              onClick={handleComplete}
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold"
            >
              {currentLessonIndex === stationLessons.length - 1 ? "Start Mini-Game" : "Next Lesson"}
              <ChevronRight className="ml-2" />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
