import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Text, Line } from "@react-three/drei";
import { stations } from "../../data/stations";
import Station from "./Station";
import ParticleEffects from "./ParticleEffects";

export default function WorldMap() {
  const groundRef = useRef<THREE.Mesh>(null);
  
  // Create a magical ground plane
  const groundGeometry = useMemo(() => new THREE.PlaneGeometry(50, 50, 32, 32), []);
  
  useFrame(({ clock }) => {
    if (groundRef.current) {
      const positions = groundRef.current.geometry.attributes.position;
      const time = clock.getElapsedTime();
      
      for (let i = 0; i < positions.count; i++) {
        const x = positions.getX(i);
        const y = positions.getY(i);
        const wave = Math.sin(x * 0.5 + time) * Math.cos(y * 0.5 + time) * 0.3;
        positions.setZ(i, wave);
      }
      
      positions.needsUpdate = true;
      groundRef.current.geometry.computeVertexNormals();
    }
  });

  return (
    <group>
      {/* Magical ground */}
      <mesh
        ref={groundRef}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.5, -10]}
        receiveShadow
      >
        <primitive object={groundGeometry} />
        <meshStandardMaterial
          color="#1a1f3a"
          wireframe={false}
          emissive="#0a0e27"
          emissiveIntensity={0.2}
        />
      </mesh>

      {/* Path connecting stations */}
      {stations.map((station, index) => {
        if (index === stations.length - 1) return null;
        const nextStation = stations[index + 1];
        const start = new THREE.Vector3(...station.position);
        const end = new THREE.Vector3(...nextStation.position);
        const mid = new THREE.Vector3().lerpVectors(start, end, 0.5);
        mid.y += 1;
        
        const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
        const points = curve.getPoints(50).map(p => [p.x, p.y, p.z] as [number, number, number]);
        
        return (
          <Line
            key={`path-${station.id}`}
            points={points}
            color="#6366f1"
            opacity={0.3}
            transparent
            lineWidth={1}
          />
        );
      })}

      {/* Render all stations */}
      {stations.map((station) => (
        <Station key={station.id} station={station} />
      ))}

      {/* Particle effects */}
      <ParticleEffects />

      {/* Title text */}
      <Text
        position={[0, 8, -5]}
        fontSize={1.5}
        color="#a78bfa"
        anchorX="center"
        anchorY="middle"
        font="/fonts/inter.json"
      >
        Radio Wizardry
      </Text>
    </group>
  );
}
