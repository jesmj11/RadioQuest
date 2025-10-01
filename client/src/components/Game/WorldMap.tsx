import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Text, Line } from "@react-three/drei";
import { stations } from "../../data/stations";
import Station from "./Station";
import ParticleEffects from "./ParticleEffects";

export default function WorldMap() {
  console.log("WorldMap rendering, stations:", stations.length);
  
  return (
    <group>
      {/* Simple test cube to verify rendering */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2, 2, 2]} />
        <meshStandardMaterial color="hotpink" />
      </mesh>

      {/* Simple ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, -10]}>
        <planeGeometry args={[50, 50]} />
        <meshStandardMaterial color="#1a1f3a" />
      </mesh>
    </group>
  );
}
