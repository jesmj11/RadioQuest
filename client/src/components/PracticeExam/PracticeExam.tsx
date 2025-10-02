import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Progress } from "../ui/progress";
import { Clock, CheckCircle, XCircle, Trophy } from "lucide-react";
import { generateExam, calculateScore, type ExamQuestion } from "../../data/examQuestions";
import { useGameState } from "../../lib/stores/useGameState";
import { useProgress } from "../../lib/stores/useProgress";

export default function PracticeExam() {
  const { returnToWorldMap } = useGameState();
  const { addXP } = useProgress();
  
  const [examStarted, setExamStarted] = useState(false);
  const [examQuestions, setExamQuestions] = useState<ExamQuestion[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [timeRemaining, setTimeRemaining] = useState(60 * 60); // 60 minutes in seconds
  const [examComplete, setExamComplete] = useState(false);
  const [results, setResults] = useState<{
    score: number;
    total: number;
    percentage: number;
    passed: boolean;
  } | null>(null);

  // Timer countdown
  useEffect(() => {
    if (!examStarted || examComplete) return;

    const timer = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          handleSubmitExam();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [examStarted, examComplete]);

  const handleStartExam = () => {
    const questions = generateExam(35);
    setExamQuestions(questions);
    setExamStarted(true);
    setAnswers({});
    setCurrentQuestion(0);
    setTimeRemaining(60 * 60);
    setExamComplete(false);
    setResults(null);
  };

  const handleAnswerSelect = (answerIndex: number) => {
    const question = examQuestions[currentQuestion];
    setAnswers(prev => ({
      ...prev,
      [question.id]: answerIndex
    }));
  };

  const handleNext = () => {
    if (currentQuestion < examQuestions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  const handleSubmitExam = async () => {
    const score = calculateScore(answers, examQuestions);
    setResults(score);
    setExamComplete(true);

    // Award XP based on performance
    const xpEarned = score.passed ? 500 : 250;
    addXP(xpEarned);

    // Save exam result to backend
    try {
      await fetch('/api/exam-results', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          score: score.score,
          totalQuestions: score.total,
          percentage: score.percentage,
          passed: score.passed,
          answers
        })
      });
    } catch (error) {
      console.error('Failed to save exam result:', error);
    }
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const answeredCount = Object.keys(answers).length;
  const progressPercent = (answeredCount / examQuestions.length) * 100;

  if (!examStarted) {
    return (
      <div className="fixed inset-0 flex items-center justify-center p-4"
        style={{ background: 'linear-gradient(to bottom, #0a0e27 0%, #1a1f3a 100%)' }}>
        <Card className="max-w-2xl w-full bg-gray-900/90 border-purple-500/30 backdrop-blur-sm p-8">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center space-y-6"
          >
            <Trophy className="w-16 h-16 text-amber-400 mx-auto" />
            <h1 className="text-4xl font-bold text-purple-300">FCC Practice Exam</h1>
            
            <div className="text-left space-y-4 text-gray-300">
              <h2 className="text-xl font-semibold text-purple-400">Exam Format:</h2>
              <ul className="list-disc list-inside space-y-2">
                <li>35 multiple-choice questions</li>
                <li>60 minute time limit</li>
                <li>74% (26 correct) needed to pass</li>
                <li>Questions from all FCC exam topics</li>
                <li>Earn 500 XP for passing, 250 XP for attempting</li>
              </ul>
              
              <div className="bg-amber-900/20 border border-amber-500/30 rounded p-4 mt-4">
                <p className="text-amber-300 text-sm">
                  <strong>Note:</strong> This simulates real exam conditions. Once started, the timer begins immediately. 
                  Answer all questions before time runs out!
                </p>
              </div>
            </div>

            <div className="flex gap-4 justify-center pt-4">
              <Button
                onClick={handleStartExam}
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                size="lg"
              >
                Start Practice Exam
              </Button>
              <Button
                onClick={returnToWorldMap}
                variant="outline"
                className="border-purple-500/30 text-purple-300"
                size="lg"
              >
                Back to World
              </Button>
            </div>
          </motion.div>
        </Card>
      </div>
    );
  }

  if (examComplete && results) {
    return (
      <div className="fixed inset-0 flex items-center justify-center p-4"
        style={{ background: 'linear-gradient(to bottom, #0a0e27 0%, #1a1f3a 100%)' }}>
        <Card className="max-w-2xl w-full bg-gray-900/90 border-purple-500/30 backdrop-blur-sm p-8">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center space-y-6"
          >
            {results.passed ? (
              <CheckCircle className="w-20 h-20 text-green-400 mx-auto" />
            ) : (
              <XCircle className="w-20 h-20 text-red-400 mx-auto" />
            )}
            
            <h1 className="text-4xl font-bold text-purple-300">
              {results.passed ? "Congratulations!" : "Keep Studying!"}
            </h1>
            
            <div className="bg-gray-800/50 rounded-lg p-6 space-y-4">
              <div className="text-6xl font-bold text-purple-400">{results.percentage}%</div>
              <div className="text-xl text-gray-300">
                {results.score} out of {results.total} correct
              </div>
              
              <div className="text-sm text-gray-400">
                {results.passed ? (
                  <span className="text-green-400">✓ You passed! (74% required)</span>
                ) : (
                  <span className="text-red-400">Need 74% to pass (26 correct answers)</span>
                )}
              </div>

              <div className="text-amber-400 font-semibold">
                +{results.passed ? 500 : 250} XP Earned!
              </div>
            </div>

            <div className="flex gap-4 justify-center">
              <Button
                onClick={handleStartExam}
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
              >
                Try Again
              </Button>
              <Button
                onClick={returnToWorldMap}
                variant="outline"
                className="border-purple-500/30 text-purple-300"
              >
                Back to World
              </Button>
            </div>
          </motion.div>
        </Card>
      </div>
    );
  }

  const question = examQuestions[currentQuestion];
  const selectedAnswer = answers[question?.id];

  return (
    <div className="fixed inset-0 overflow-y-auto"
      style={{ background: 'linear-gradient(to bottom, #0a0e27 0%, #1a1f3a 100%)' }}>
      <div className="min-h-screen p-4 py-8">
        {/* Header with timer and progress */}
        <div className="max-w-4xl mx-auto mb-6 flex justify-between items-center">
          <Card className="bg-gray-900/90 border-purple-500/30 p-4 flex items-center gap-3">
            <Clock className="text-purple-400" size={20} />
            <div>
              <div className="text-xs text-gray-400">Time Remaining</div>
              <div className={`text-lg font-bold ${timeRemaining < 300 ? 'text-red-400' : 'text-purple-300'}`}>
                {formatTime(timeRemaining)}
              </div>
            </div>
          </Card>

          <Card className="bg-gray-900/90 border-purple-500/30 p-4">
            <div className="text-xs text-gray-400 mb-1">
              Question {currentQuestion + 1} of {examQuestions.length}
            </div>
            <div className="text-sm text-purple-300">
              {answeredCount} answered
            </div>
            <Progress value={progressPercent} className="h-2 mt-2 w-32" />
          </Card>
        </div>

        {/* Question Card */}
        <Card className="max-w-4xl mx-auto bg-gray-900/90 border-purple-500/30 p-8">
          <div className="space-y-6">
            <div>
              <div className="text-sm text-gray-400 mb-2">
                {question.category} - {question.id}
              </div>
              <h2 className="text-2xl text-purple-300 font-semibold">
                {question.question}
              </h2>
            </div>

            <div className="space-y-3">
              {question.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(index)}
                  className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                    selectedAnswer === index
                      ? 'border-purple-500 bg-purple-900/30'
                      : 'border-gray-700 bg-gray-800/50 hover:border-gray-600'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                      selectedAnswer === index
                        ? 'border-purple-500 bg-purple-500'
                        : 'border-gray-600'
                    }`}>
                      {selectedAnswer === index && (
                        <div className="w-3 h-3 bg-white rounded-full" />
                      )}
                    </div>
                    <span className="text-gray-300">{option}</span>
                  </div>
                </button>
              ))}
            </div>

            {/* Navigation */}
            <div className="flex justify-between pt-6">
              <Button
                onClick={handlePrevious}
                disabled={currentQuestion === 0}
                variant="outline"
                className="border-purple-500/30 text-purple-300"
              >
                Previous
              </Button>

              <div className="flex gap-3">
                {currentQuestion < examQuestions.length - 1 ? (
                  <Button
                    onClick={handleNext}
                    className="bg-purple-600 hover:bg-purple-700"
                  >
                    Next Question
                  </Button>
                ) : (
                  <Button
                    onClick={handleSubmitExam}
                    className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700"
                  >
                    Submit Exam
                  </Button>
                )}
              </div>
            </div>

            {/* Quick navigation grid */}
            <div className="border-t border-gray-700 pt-6">
              <div className="text-sm text-gray-400 mb-3">Jump to Question:</div>
              <div className="grid grid-cols-7 gap-2">
                {examQuestions.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentQuestion(index)}
                    className={`p-2 rounded text-sm font-semibold ${
                      currentQuestion === index
                        ? 'bg-purple-600 text-white'
                        : answers[examQuestions[index].id] !== undefined
                        ? 'bg-green-900/50 text-green-400 border border-green-700'
                        : 'bg-gray-800 text-gray-400 border border-gray-700'
                    }`}
                  >
                    {index + 1}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
