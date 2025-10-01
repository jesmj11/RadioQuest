import { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { useGameState } from "../../lib/stores/useGameState";
import { useProgress } from "../../lib/stores/useProgress";
import { useAudio } from "../../lib/stores/useAudio";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Radio as RadioIcon } from "lucide-react";

export default function CallSignMemory() {
  const { returnToWorldMap } = useGameState();
  const { addXP, incrementMiniGameStat } = useProgress();
  const { playHit, playSuccess } = useAudio();

  const phonetics: { [key: string]: string } = useMemo(() => ({
    A: "Alpha", B: "Bravo", C: "Charlie", D: "Delta", E: "Echo",
    F: "Foxtrot", G: "Golf", H: "Hotel", I: "India", J: "Juliet",
    K: "Kilo", L: "Lima", M: "Mike", N: "November", O: "Oscar",
    P: "Papa", Q: "Quebec", R: "Romeo", S: "Sierra", T: "Tango",
    U: "Uniform", V: "Victor", W: "Whiskey", X: "X-ray", Y: "Yankee", Z: "Zulu",
    "0": "Zero", "1": "One", "2": "Two", "3": "Three", "4": "Four",
    "5": "Five", "6": "Six", "7": "Seven", "8": "Eight", "9": "Nine"
  }), []);

  const generateCallSign = () => {
    const prefixes = ["K", "W", "N", "A"];
    const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
    const number = Math.floor(Math.random() * 10);
    const suffix = Array.from({ length: 3 }, () => 
      String.fromCharCode(65 + Math.floor(Math.random() * 26))
    ).join("");
    return `${prefix}${number}${suffix}`;
  };

  const [currentCallSign, setCurrentCallSign] = useState(generateCallSign());
  const [userInput, setUserInput] = useState("");
  const [score, setScore] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [feedback, setFeedback] = useState<"correct" | "incorrect" | null>(null);

  const phoneticCallSign = currentCallSign
    .split("")
    .map(char => phonetics[char] || char)
    .join(" ");

  const checkAnswer = () => {
    setAttempts(attempts + 1);
    if (userInput.toUpperCase() === currentCallSign) {
      playSuccess();
      setScore(score + 1);
      setFeedback("correct");
      incrementMiniGameStat("callsign");
      setTimeout(() => {
        setCurrentCallSign(generateCallSign());
        setUserInput("");
        setFeedback(null);
      }, 1500);
    } else {
      playHit();
      setFeedback("incorrect");
      setTimeout(() => setFeedback(null), 1000);
    }
  };

  const handleComplete = () => {
    const xpReward = score * 20;
    addXP(xpReward);
    returnToWorldMap();
  };

  const accuracy = attempts > 0 ? Math.round((score / attempts) * 100) : 0;

  return (
    <div className="w-full h-full flex items-center justify-center p-4" style={{
      background: 'linear-gradient(to bottom, #0a0e27 0%, #1a1f3a 100%)'
    }}>
      <Card className="max-w-3xl w-full bg-gray-900/95 border-purple-500/30 backdrop-blur-sm p-6">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <RadioIcon className="text-amber-400" size={32} />
              <h2 className="text-3xl font-bold text-amber-400">Call Sign Memory</h2>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-purple-400">{score} Correct</div>
              <div className="text-sm text-gray-400">Accuracy: {accuracy}%</div>
            </div>
          </div>

          <p className="text-gray-300">
            Listen to the phonetic call sign and type the actual call sign. Master the NATO phonetic alphabet!
          </p>

          <motion.div
            key={currentCallSign}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-gray-800/50 border-2 border-purple-500/30 p-8 rounded-lg text-center"
          >
            <div className="text-sm text-purple-300 mb-2">Phonetic Call Sign:</div>
            <div className="text-3xl font-bold text-blue-300 tracking-wider">
              {phoneticCallSign}
            </div>
          </motion.div>

          <div className="space-y-3">
            <label className="text-purple-300 font-semibold">Enter Call Sign:</label>
            <input
              type="text"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value.toUpperCase())}
              onKeyPress={(e) => e.key === "Enter" && checkAnswer()}
              placeholder="e.g., K0ABC"
              className="w-full bg-gray-800 border-2 border-purple-500/30 rounded-lg p-4 text-xl text-white font-mono tracking-wider focus:border-purple-500 focus:outline-none"
              maxLength={6}
            />
          </div>

          {feedback === "correct" && (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-green-900/30 border border-green-500/50 p-4 rounded-lg text-center"
            >
              <div className="text-2xl text-green-300">✓ Correct! Well done!</div>
            </motion.div>
          )}

          {feedback === "incorrect" && (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-red-900/30 border border-red-500/50 p-4 rounded-lg text-center"
            >
              <div className="text-xl text-red-300">✗ Try again! Answer: {currentCallSign}</div>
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
            <div className="flex gap-3">
              <Button
                onClick={() => {
                  setCurrentCallSign(generateCallSign());
                  setUserInput("");
                  setFeedback(null);
                }}
                variant="outline"
                className="border-purple-500/30 text-purple-300"
              >
                Skip
              </Button>
              <Button
                onClick={checkAnswer}
                disabled={userInput.length === 0}
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold"
              >
                Check
              </Button>
            </div>
          </div>

          {score >= 10 && (
            <Button
              onClick={handleComplete}
              className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold"
            >
              Complete Challenge & Claim {score * 20} XP
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
}
