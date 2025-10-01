export default function Lights() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <directionalLight
        position={[10, 10, 5]}
        intensity={0.8}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      <pointLight position={[0, 5, 0]} intensity={0.5} color="#a78bfa" />
      <pointLight position={[-10, 3, -10]} intensity={0.3} color="#3b82f6" />
      <pointLight position={[10, 3, -10]} intensity={0.3} color="#8b5cf6" />
    </>
  );
}
