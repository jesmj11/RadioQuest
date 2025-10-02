import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect, useState } from "react";
import "@fontsource/inter";
import { useGameState } from "./lib/stores/useGameState";
import { useProgress } from "./lib/stores/useProgress";
import { useAuth } from "./lib/stores/useAuth";
import MainMenu from "./components/UI/MainMenu";
import WorldMap from "./components/Game/WorldMap";
import Lights from "./components/Game/Lights";
import StationLesson from "./components/UI/StationLesson";
import ProgressBar from "./components/UI/ProgressBar";
import BadgeDisplay from "./components/UI/BadgeDisplay";
import SoundManager from "./components/SoundManager";
import FrequencyMatch from "./components/MiniGames/FrequencyMatch";
import CircuitBuilder from "./components/MiniGames/CircuitBuilder";
import CallSignMemory from "./components/MiniGames/CallSignMemory";
import RegulationQuiz from "./components/MiniGames/RegulationQuiz";
import PracticeExam from "./components/PracticeExam/PracticeExam";
import Leaderboard from "./components/UI/Leaderboard";
import { Login } from "./components/Auth/Login";
import { Signup } from "./components/Auth/Signup";
import { motion, AnimatePresence } from "framer-motion";

function App() {
  const { gamePhase, currentMiniGame, showLeaderboard, setShowLeaderboard } = useGameState();
  const { loadProgress } = useProgress();
  const { user, loading, checkAuth } = useAuth();
  const [authMode, setAuthMode] = useState<"login" | "signup">("login");

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  useEffect(() => {
    if (user) {
      loadProgress();
    }
  }, [user, loadProgress]);

  if (loading) {
    return (
      <div style={{ 
        width: '100vw', 
        height: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        fontSize: '1.5rem'
      }}>
        Loading...
      </div>
    );
  }

  if (!user) {
    return authMode === "login" ? (
      <Login onSwitchToSignup={() => setAuthMode("signup")} />
    ) : (
      <Signup onSwitchToLogin={() => setAuthMode("login")} />
    );
  }

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden', background: 'linear-gradient(to bottom, #0a0e27 0%, #1a1f3a 100%)' }}>
      <SoundManager />
      
      <AnimatePresence mode="wait">
        {gamePhase === 'menu' && (
          <motion.div
            key="menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            style={{ position: 'absolute', inset: 0, zIndex: 20 }}
          >
            <MainMenu />
          </motion.div>
        )}

        {gamePhase === 'worldmap' && (
          <>
            <Canvas
              shadows
              camera={{
                position: [0, 15, 20],
                fov: 50,
                near: 0.1,
                far: 1000
              }}
              gl={{
                antialias: true,
                powerPreference: "default"
              }}
            >
              <color attach="background" args={["#0a0e27"]} />
              <Lights />
              <Suspense fallback={null}>
                <WorldMap />
              </Suspense>
            </Canvas>
            <ProgressBar />
            <BadgeDisplay />
          </>
        )}

        {gamePhase === 'lesson' && (
          <motion.div
            key="lesson"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            style={{ position: 'absolute', inset: 0, zIndex: 20 }}
          >
            <StationLesson />
          </motion.div>
        )}

        {gamePhase === 'minigame' && currentMiniGame === 'frequency' && (
          <motion.div
            key="frequency"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ position: 'absolute', inset: 0, zIndex: 20 }}
          >
            <FrequencyMatch />
          </motion.div>
        )}

        {gamePhase === 'minigame' && currentMiniGame === 'circuit' && (
          <motion.div
            key="circuit"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ position: 'absolute', inset: 0, zIndex: 20 }}
          >
            <CircuitBuilder />
          </motion.div>
        )}

        {gamePhase === 'minigame' && currentMiniGame === 'callsign' && (
          <motion.div
            key="callsign"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ position: 'absolute', inset: 0, zIndex: 20 }}
          >
            <CallSignMemory />
          </motion.div>
        )}

        {gamePhase === 'minigame' && currentMiniGame === 'quiz' && (
          <motion.div
            key="quiz"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ position: 'absolute', inset: 0, zIndex: 20 }}
          >
            <RegulationQuiz />
          </motion.div>
        )}

        {gamePhase === 'exam' && (
          <motion.div
            key="exam"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            style={{ position: 'absolute', inset: 0, zIndex: 20 }}
          >
            <PracticeExam />
          </motion.div>
        )}
      </AnimatePresence>

      {showLeaderboard && (
        <Leaderboard onClose={() => setShowLeaderboard(false)} />
      )}
    </div>
  );
}

export default App;
