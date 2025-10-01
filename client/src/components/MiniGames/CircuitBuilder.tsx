import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { useGameState } from "../../lib/stores/useGameState";
import { useProgress } from "../../lib/stores/useProgress";
import { useAudio } from "../../lib/stores/useAudio";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Zap } from "lucide-react";

interface CircuitComponent {
  id: string;
  name: string;
  symbol: string;
  type: string;
}

export default function CircuitBuilder() {
  const { returnToWorldMap } = useGameState();
  const { addXP, incrementMiniGameStat } = useProgress();
  const { playSuccess } = useAudio();

  const components: CircuitComponent[] = useMemo(() => [
    { id: "battery", name: "Battery", symbol: "⚡", type: "power" },
    { id: "resistor", name: "Resistor", symbol: "—[R]—", type: "passive" },
    { id: "led", name: "LED", symbol: "—>|—", type: "output" },
    { id: "capacitor", name: "Capacitor", symbol: "—||(—", type: "passive" },
  ], []);

  const correctCircuit = ["battery", "resistor", "led"];
  const [circuit, setCircuit] = useState<string[]>([]);
  const [isCorrect, setIsCorrect] = useState(false);

  const addComponent = (componentId: string) => {
    if (circuit.length < 4) {
      setCircuit([...circuit, componentId]);
    }
  };

  const removeComponent = (index: number) => {
    setCircuit(circuit.filter((_, i) => i !== index));
    setIsCorrect(false);
  };

  const checkCircuit = () => {
    const isValid = circuit.length === correctCircuit.length &&
      circuit.every((comp, idx) => comp === correctCircuit[idx]);
    
    setIsCorrect(isValid);
    if (isValid) {
      playSuccess();
      addXP(100);
      incrementMiniGameStat("circuit");
    }
  };

  const reset = () => {
    setCircuit([]);
    setIsCorrect(false);
  };

  return (
    <div className="w-full h-full flex items-center justify-center p-4" style={{
      background: 'linear-gradient(to bottom, #0a0e27 0%, #1a1f3a 100%)'
    }}>
      <Card className="max-w-4xl w-full bg-gray-900/95 border-purple-500/30 backdrop-blur-sm p-6">
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <Zap className="text-purple-400" size={32} />
            <h2 className="text-3xl font-bold text-purple-400">Circuit Builder Challenge</h2>
          </div>

          <p className="text-gray-300">
            Build a simple LED circuit! Connect the components in the correct order: Battery → Resistor → LED
          </p>

          {/* Component Selection */}
          <div>
            <h3 className="text-lg font-semibold text-purple-300 mb-3">Available Components</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {components.map(comp => (
                <motion.button
                  key={comp.id}
                  onClick={() => addComponent(comp.id)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gray-800/50 border-2 border-purple-500/30 hover:border-purple-500/60 p-4 rounded-lg transition-all"
                >
                  <div className="text-3xl mb-2">{comp.symbol}</div>
                  <div className="text-sm text-gray-300">{comp.name}</div>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Circuit Display */}
          <div>
            <h3 className="text-lg font-semibold text-purple-300 mb-3">Your Circuit</h3>
            <div className="bg-gray-800/50 border-2 border-purple-500/30 p-6 rounded-lg min-h-32">
              {circuit.length === 0 ? (
                <div className="text-center text-gray-500 py-8">
                  Click components above to build your circuit
                </div>
              ) : (
                <div className="flex items-center justify-center gap-4 flex-wrap">
                  {circuit.map((compId, index) => {
                    const comp = components.find(c => c.id === compId);
                    return (
                      <motion.div
                        key={`${compId}-${index}`}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="relative"
                      >
                        <div className="bg-purple-900/30 border border-purple-500/50 p-3 rounded-lg">
                          <div className="text-2xl">{comp?.symbol}</div>
                        </div>
                        <button
                          onClick={() => removeComponent(index)}
                          className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full w-6 h-6 text-xs hover:bg-red-700"
                        >
                          ×
                        </button>
                        {index < circuit.length - 1 && (
                          <div className="absolute top-1/2 -right-6 transform -translate-y-1/2 text-purple-400">
                            →
                          </div>
                        )}
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Results */}
          {isCorrect && (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-green-900/30 border border-green-500/50 p-4 rounded-lg text-center"
            >
              <div className="text-4xl mb-2">⚡ Circuit Complete! ⚡</div>
              <p className="text-green-300">Perfect! You've built a working LED circuit. +100 XP!</p>
            </motion.div>
          )}

          {/* Actions */}
          <div className="flex gap-3 justify-between">
            <Button
              variant="outline"
              onClick={returnToWorldMap}
              className="border-purple-500/30 text-purple-300"
            >
              Return to Map
            </Button>
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={reset}
                className="border-purple-500/30 text-purple-300"
              >
                Reset
              </Button>
              <Button
                onClick={checkCircuit}
                disabled={circuit.length === 0}
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold"
              >
                Check Circuit
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
