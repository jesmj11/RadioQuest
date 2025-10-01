import { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { useGameState } from "../../lib/stores/useGameState";
import { useProgress } from "../../lib/stores/useProgress";
import { useAudio } from "../../lib/stores/useAudio";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Radio } from "lucide-react";

interface FrequencyPair {
  id: string;
  frequency: string;
  band: string;
}

export default function FrequencyMatch() {
  const { returnToWorldMap } = useGameState();
  const { addXP } = useProgress();
  const { playHit, playSuccess } = useAudio();
  
  const frequencies: FrequencyPair[] = useMemo(() => [
    { id: "1", frequency: "146.52 MHz", band: "2m VHF" },
    { id: "2", frequency: "446.0 MHz", band: "70cm UHF" },
    { id: "3", frequency: "7.200 MHz", band: "40m HF" },
    { id: "4", frequency: "28.5 MHz", band: "10m HF" },
    { id: "5", frequency: "144.2 MHz", band: "2m VHF" },
    { id: "6", frequency: "50.1 MHz", band: "6m VHF" },
  ], []);

  const [selectedFrequency, setSelectedFrequency] = useState<string | null>(null);
  const [selectedBand, setSelectedBand] = useState<string | null>(null);
  const [matches, setMatches] = useState<string[]>([]);
  const [score, setScore] = useState(0);
  const [attempts, setAttempts] = useState(0);

  // Shuffle bands
  const shuffledBands = useMemo(() => {
    const bands = frequencies.map(f => ({ id: f.id, band: f.band }));
    return bands.sort(() => Math.random() - 0.5);
  }, [frequencies]);

  useEffect(() => {
    if (selectedFrequency && selectedBand) {
      setAttempts(attempts + 1);
      const freqPair = frequencies.find(f => f.id === selectedFrequency);
      
      if (freqPair && freqPair.id === selectedBand) {
        playSuccess();
        setMatches([...matches, selectedFrequency]);
        setScore(score + 1);
      } else {
        playHit();
      }
      
      setSelectedFrequency(null);
      setSelectedBand(null);
    }
  }, [selectedFrequency, selectedBand]);

  const handleComplete = () => {
    const xpReward = Math.floor((score / frequencies.length) * 100);
    addXP(xpReward);
    
    // Award badge if 100% accuracy - calculate from current state
    const finalAccuracy = attempts > 0 ? Math.round((score / attempts) * 100) : 0;
    if (finalAccuracy === 100 && score === frequencies.length) {
      const { earnBadge } = useProgress.getState();
      earnBadge("frequency_wizard");
    }
    
    returnToWorldMap();
  };

  const isComplete = matches.length === frequencies.length;
  const accuracy = attempts > 0 ? Math.round((score / attempts) * 100) : 0;

  return (
    <div className="w-full h-full flex items-center justify-center p-4" style={{
      background: 'linear-gradient(to bottom, #0a0e27 0%, #1a1f3a 100%)'
    }}>
      <Card className="max-w-4xl w-full bg-gray-900/95 border-purple-500/30 backdrop-blur-sm p-6">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Radio className="text-blue-400" size={32} />
              <h2 className="text-3xl font-bold text-blue-400">Frequency Match Challenge</h2>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-purple-400">{score}/{frequencies.length}</div>
              <div className="text-sm text-gray-400">Accuracy: {accuracy}%</div>
            </div>
          </div>

          <p className="text-gray-300">
            Match each frequency to its correct amateur radio band. Click a frequency, then click its matching band!
          </p>

          {!isComplete ? (
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-purple-300">Frequencies</h3>
                {frequencies.map(freq => (
                  <motion.button
                    key={freq.id}
                    onClick={() => !matches.includes(freq.id) && setSelectedFrequency(freq.id)}
                    disabled={matches.includes(freq.id)}
                    whileHover={{ scale: matches.includes(freq.id) ? 1 : 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full p-4 rounded-lg border-2 transition-all ${
                      matches.includes(freq.id)
                        ? 'bg-green-900/30 border-green-500/50 text-green-300 cursor-not-allowed'
                        : selectedFrequency === freq.id
                        ? 'bg-blue-900/50 border-blue-500 text-blue-300'
                        : 'bg-gray-800/50 border-purple-500/30 text-gray-300 hover:border-purple-500/60'
                    }`}
                  >
                    <div className="text-xl font-mono">{freq.frequency}</div>
                  </motion.button>
                ))}
              </div>

              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-purple-300">Bands</h3>
                {shuffledBands.map(band => (
                  <motion.button
                    key={band.id}
                    onClick={() => !matches.includes(band.id) && setSelectedBand(band.id)}
                    disabled={matches.includes(band.id)}
                    whileHover={{ scale: matches.includes(band.id) ? 1 : 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full p-4 rounded-lg border-2 transition-all ${
                      matches.includes(band.id)
                        ? 'bg-green-900/30 border-green-500/50 text-green-300 cursor-not-allowed'
                        : selectedBand === band.id
                        ? 'bg-blue-900/50 border-blue-500 text-blue-300'
                        : 'bg-gray-800/50 border-purple-500/30 text-gray-300 hover:border-purple-500/60'
                    }`}
                  >
                    <div className="text-xl font-semibold">{band.band}</div>
                  </motion.button>
                ))}
              </div>
            </div>
          ) : (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center space-y-4 py-8"
            >
              <div className="text-6xl">🎉</div>
              <h3 className="text-3xl font-bold text-green-400">Perfect Match!</h3>
              <p className="text-xl text-gray-300">
                You've mastered frequency matching with {accuracy}% accuracy!
              </p>
            </motion.div>
          )}

          <div className="flex justify-between pt-4">
            <Button
              variant="outline"
              onClick={returnToWorldMap}
              className="border-purple-500/30 text-purple-300"
            >
              Return to Map
            </Button>
            {isComplete && (
              <Button
                onClick={handleComplete}
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold"
              >
                Claim Rewards
              </Button>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}
