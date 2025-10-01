import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { useGameState } from "../../lib/stores/useGameState";
import { useProgress } from "../../lib/stores/useProgress";
import { useAudio } from "../../lib/stores/useAudio";
import { fccQuestions } from "../../data/fccQuestions";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { GraduationCap } from "lucide-react";

export default function RegulationQuiz() {
  const { returnToWorldMap, currentStation } = useGameState();
  const { addXP, setQuizScore } = useProgress();
  const { playHit, playSuccess } = useAudio();

  // Filter questions by current station's category
  const quizQuestions = useMemo(() => {
    let category = "regulations";
    if (currentStation === "station1") category = "waves";
    if (currentStation === "station2") category = "circuits";
    if (currentStation === "station3") category = "safety";
    if (currentStation === "station4") category = "operating";
    
    const filtered = fccQuestions.filter(q => q.category === category);
    return filtered.sort(() => Math.random() - 0.5).slice(0, 10);
  }, [currentStation]);

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const currentQuestion = quizQuestions[currentQuestionIndex];

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
    setShowResult(true);
    
    if (answerIndex === currentQuestion.correctAnswer) {
      playSuccess();
      setScore(score + 1);
    } else {
      playHit();
    }
  };

  const handleNext = () => {
    if (currentQuestionIndex < quizQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      const percentage = Math.round((score / quizQuestions.length) * 100);
      setQuizScore(currentStation || "quiz", percentage);
      setIsComplete(true);
    }
  };

  const handleComplete = () => {
    const xpReward = score * 15;
    addXP(xpReward);
    returnToWorldMap();
  };

  if (isComplete) {
    const percentage = Math.round((score / quizQuestions.length) * 100);
    return (
      <div className="w-full h-full flex items-center justify-center p-4" style={{
        background: 'linear-gradient(to bottom, #0a0e27 0%, #1a1f3a 100%)'
      }}>
        <Card className="max-w-2xl w-full bg-gray-900/95 border-purple-500/30 backdrop-blur-sm p-8">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center space-y-6"
          >
            <GraduationCap className="text-purple-400 mx-auto" size={64} />
            <h2 className="text-4xl font-bold text-purple-400">Quiz Complete!</h2>
            <div className="text-6xl font-bold text-blue-400">{percentage}%</div>
            <p className="text-xl text-gray-300">
              You scored {score} out of {quizQuestions.length}
            </p>
            
            {percentage >= 80 ? (
              <div className="bg-green-900/30 border border-green-500/50 p-4 rounded-lg">
                <p className="text-green-300 text-lg">Excellent work! You're ready for the next challenge! 🎉</p>
              </div>
            ) : (
              <div className="bg-amber-900/30 border border-amber-500/50 p-4 rounded-lg">
                <p className="text-amber-300 text-lg">Keep studying! Review the lessons and try again.</p>
              </div>
            )}

            <Button
              onClick={handleComplete}
              className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold text-lg py-6"
            >
              Claim {score * 15} XP & Return
            </Button>
          </motion.div>
        </Card>
      </div>
    );
  }

  return (
    <div className="w-full h-full flex items-center justify-center p-4" style={{
      background: 'linear-gradient(to bottom, #0a0e27 0%, #1a1f3a 100%)'
    }}>
      <Card className="max-w-3xl w-full bg-gray-900/95 border-purple-500/30 backdrop-blur-sm p-6">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <GraduationCap className="text-purple-400" size={32} />
              <h2 className="text-2xl font-bold text-purple-400">FCC Practice Quiz</h2>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-400">
                Question {currentQuestionIndex + 1} of {quizQuestions.length}
              </div>
              <div className="text-lg font-bold text-purple-400">
                Score: {score}/{quizQuestions.length}
              </div>
            </div>
          </div>

          <div className="bg-gray-800/50 border-2 border-purple-500/30 p-6 rounded-lg">
            <p className="text-xl text-gray-200 leading-relaxed">
              {currentQuestion.question}
            </p>
          </div>

          <div className="space-y-3">
            {currentQuestion.options.map((option, index) => {
              const isCorrect = index === currentQuestion.correctAnswer;
              const isSelected = index === selectedAnswer;
              
              let buttonClass = "bg-gray-800/50 border-2 border-purple-500/30 hover:border-purple-500/60 text-gray-300";
              
              if (showResult) {
                if (isCorrect) {
                  buttonClass = "bg-green-900/50 border-2 border-green-500 text-green-300";
                } else if (isSelected && !isCorrect) {
                  buttonClass = "bg-red-900/50 border-2 border-red-500 text-red-300";
                }
              } else if (isSelected) {
                buttonClass = "bg-blue-900/50 border-2 border-blue-500 text-blue-300";
              }

              return (
                <motion.button
                  key={index}
                  onClick={() => !showResult && handleAnswerSelect(index)}
                  disabled={showResult}
                  whileHover={{ scale: showResult ? 1 : 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className={`w-full p-4 rounded-lg text-left transition-all ${buttonClass}`}
                >
                  <div className="flex items-center gap-3">
                    <div className="font-bold text-lg">
                      {String.fromCharCode(65 + index)}.
                    </div>
                    <div className="flex-1">{option}</div>
                    {showResult && isCorrect && <div className="text-2xl">✓</div>}
                    {showResult && isSelected && !isCorrect && <div className="text-2xl">✗</div>}
                  </div>
                </motion.button>
              );
            })}
          </div>

          {showResult && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-center"
            >
              <Button
                onClick={handleNext}
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold px-8"
              >
                {currentQuestionIndex < quizQuestions.length - 1 ? "Next Question" : "See Results"}
              </Button>
            </motion.div>
          )}
        </div>
      </Card>
    </div>
  );
}
