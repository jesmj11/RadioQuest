import { useState } from "react";
import { useProgress } from "../../lib/stores/useProgress";
import { badges } from "../../data/badges";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Award, ChevronDown, ChevronUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function BadgeDisplay() {
  const { earnedBadges } = useProgress();
  const [isExpanded, setIsExpanded] = useState(false);

  const earnedBadgesList = badges.filter(b => earnedBadges.includes(b.id));
  const latestBadge = earnedBadgesList[earnedBadgesList.length - 1];

  return (
    <div className="absolute top-4 right-4">
      <Card className="bg-gray-900/90 border-purple-500/30 backdrop-blur-sm p-3">
        <Button
          variant="ghost"
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center gap-2 text-purple-300 hover:text-purple-200"
        >
          <Award size={20} />
          <span className="font-semibold">{earnedBadges.length} Badges</span>
          {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </Button>

        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div className="mt-3 space-y-2 max-h-96 overflow-y-auto">
                {earnedBadgesList.length === 0 ? (
                  <div className="text-sm text-gray-400 text-center py-4">
                    No badges earned yet. Complete lessons to earn badges!
                  </div>
                ) : (
                  earnedBadgesList.map((badge) => (
                    <div
                      key={badge.id}
                      className="flex items-start gap-3 bg-purple-900/20 p-3 rounded-lg border border-purple-500/20"
                    >
                      <div className="text-2xl">{badge.icon}</div>
                      <div className="flex-1">
                        <div className="font-semibold text-purple-300 text-sm">
                          {badge.name}
                        </div>
                        <div className="text-xs text-gray-400">
                          {badge.description}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>

      {/* Latest badge notification */}
      <AnimatePresence>
        {latestBadge && (
          <motion.div
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 100, opacity: 0 }}
            className="mt-2"
          >
            <Card className="bg-gradient-to-r from-purple-600 to-blue-600 border-none p-3">
              <div className="flex items-center gap-2 text-white">
                <div className="text-xl">{latestBadge.icon}</div>
                <div className="text-sm font-semibold">{latestBadge.name}</div>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
