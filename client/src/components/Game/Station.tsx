import { useRef, useState, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Text } from "@react-three/drei";
import { useGameState } from "../../lib/stores/useGameState";
import { useProgress } from "../../lib/stores/useProgress";
import type { Station as StationType } from "../../data/stations";

interface StationProps {
  station: StationType;
}

export default function Station({ station }: StationProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const { setGamePhase, setCurrentStation } = useGameState();
  const { unlockedStations, xp } = useProgress();
  
  const isUnlocked = unlockedStations.includes(station.id) || xp >= station.unlockRequirement;
  const isLocked = !isUnlocked;

  // Pre-calculate random rotation values
  const rotationSpeed = useMemo(() => Math.random() * 0.3 + 0.2, []);
  const floatOffset = useMemo(() => Math.random() * Math.PI * 2, []);

  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01 * rotationSpeed;
      meshRef.current.position.y = Math.sin(clock.getElapsedTime() + floatOffset) * 0.2;
    }
    if (ringRef.current && isUnlocked) {
      ringRef.current.rotation.z += 0.02;
    }
  });

  const handleClick = () => {
    if (isUnlocked) {
      setCurrentStation(station.id);
      setGamePhase("lesson");
    }
  };

  return (
    <group position={station.position}>
      {/* Outer glow ring for unlocked stations */}
      {isUnlocked && (
        <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.5, 0.1, 16, 32]} />
          <meshStandardMaterial
            color={station.color}
            emissive={station.color}
            emissiveIntensity={hovered ? 1 : 0.5}
            transparent
            opacity={0.6}
          />
        </mesh>
      )}

      {/* Main station crystal */}
      <mesh
        ref={meshRef}
        onClick={handleClick}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        castShadow
      >
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color={isLocked ? "#4b5563" : station.color}
          emissive={isLocked ? "#1f2937" : station.color}
          emissiveIntensity={hovered && isUnlocked ? 1 : 0.3}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>

      {/* Lock icon for locked stations */}
      {isLocked && (
        <mesh position={[0, 1.5, 0]}>
          <boxGeometry args={[0.5, 0.6, 0.2]} />
          <meshStandardMaterial color="#9ca3af" />
        </mesh>
      )}

      {/* Station name - removed Text component temporarily */}
      {/* <Text
        position={[0, -2, 0]}
        fontSize={0.3}
        color={isLocked ? "#9ca3af" : "#e5e7eb"}
        anchorX="center"
        anchorY="middle"
        font="/fonts/inter.json"
      >
        {station.name}
      </Text> */}

      {/* XP requirement for locked stations - removed Text component temporarily */}
      {/* {isLocked && (
        <Text
          position={[0, -2.5, 0]}
          fontSize={0.2}
          color="#6b7280"
          anchorX="center"
          anchorY="middle"
          font="/fonts/inter.json"
        >
          {station.unlockRequirement} XP Required
        </Text>
      )} */}
    </group>
  );
}
