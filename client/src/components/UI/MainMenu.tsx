import { motion } from "framer-motion";
import { useGameState } from "../../lib/stores/useGameState";
import { useAuth } from "../../lib/stores/useAuth";
import { Button } from "../ui/button";
import { Card } from "../ui/card";

export default function MainMenu() {
  const { startGame } = useGameState();
  const { user, logout } = useAuth();

  return (
    <div className="w-full h-full flex items-center justify-center p-4" style={{ 
      background: 'linear-gradient(to bottom, #0a0e27 0%, #1a1f3a 100%)'
    }}>
      <div className="absolute top-4 right-4 flex items-center gap-4">
        <div className="text-purple-300 text-sm">
          {user?.callSign ? (
            <>
              <span className="font-mono font-bold text-cyan-400">{user.callSign}</span>
              <span className="ml-2 text-gray-400">({user.username})</span>
            </>
          ) : (
            <span className="font-semibold">{user?.username}</span>
          )}
          {user?.role && <span className="ml-2 px-2 py-1 bg-purple-900/40 rounded text-xs">{user.role}</span>}
        </div>
        <Button
          onClick={logout}
          variant="outline"
          size="sm"
          className="border-purple-500/30 text-purple-300 hover:bg-purple-900/20"
        >
          Logout
        </Button>
      </div>

      <Card className="max-w-2xl w-full bg-gray-900/90 border-purple-500/30 backdrop-blur-sm">
        <div className="p-8 space-y-6">
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl font-bold text-center bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Radio Wizardry
            </h1>
            <p className="text-xl text-center text-purple-300 mt-2">
              Master the Airwaves
            </p>
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-4"
          >
            <p className="text-gray-300 text-center">
              Embark on an epic quest to become a licensed ham radio operator! 
              Travel through magical stations, master radio waves, circuits, and FCC regulations, 
              and earn your place among the Radio Wizards.
            </p>

            <div className="grid grid-cols-2 gap-4 text-sm text-gray-400">
              <div className="bg-purple-900/20 p-3 rounded-lg border border-purple-500/20">
                <div className="text-purple-400 font-semibold">📡 Interactive Lessons</div>
                <div>Learn radio fundamentals</div>
              </div>
              <div className="bg-blue-900/20 p-3 rounded-lg border border-blue-500/20">
                <div className="text-blue-400 font-semibold">🎮 Mini-Games</div>
                <div>Practice your skills</div>
              </div>
              <div className="bg-green-900/20 p-3 rounded-lg border border-green-500/20">
                <div className="text-green-400 font-semibold">⭐ Earn Badges</div>
                <div>Track your progress</div>
              </div>
              <div className="bg-amber-900/20 p-3 rounded-lg border border-amber-500/20">
                <div className="text-amber-400 font-semibold">🎓 FCC Exam Prep</div>
                <div>Get license ready</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex justify-center pt-4"
          >
            <Button
              onClick={startGame}
              size="lg"
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold px-8 py-6 text-lg"
            >
              Begin Your Journey
            </Button>
          </motion.div>
        </div>
      </Card>
    </div>
  );
}
