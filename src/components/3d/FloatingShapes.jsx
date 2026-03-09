import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

const FloatingShapes = () => {
  const cubeRef = useRef();
  const torusRef = useRef();
  const icoRef = useRef();

  useFrame((state, delta) => {
    cubeRef.current.rotation.x += delta * 0.5;
    cubeRef.current.rotation.y += delta * 0.8;
    cubeRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.2;

    torusRef.current.rotation.x -= delta * 0.4;
    torusRef.current.rotation.z += delta * 0.3;

    icoRef.current.rotation.y += delta * 0.45;
    icoRef.current.position.x = Math.sin(state.clock.elapsedTime * 0.6) * 1.7;
  });

  return (
    <group>
      <mesh ref={cubeRef} position={[0, 0, 0]}>
        <boxGeometry args={[1.3, 1.3, 1.3]} />
        <meshStandardMaterial color="#8bd6ff" metalness={0.7} roughness={0.2} />
      </mesh>

      <mesh ref={torusRef} position={[2.3, 1.1, -1.2]}>
        <torusKnotGeometry args={[0.45, 0.16, 120, 16]} />
        <meshStandardMaterial color="#67e8f9" emissive="#155e75" />
      </mesh>

      <mesh ref={icoRef} position={[-2.1, -0.9, -1.5]}>
        <icosahedronGeometry args={[0.7, 0]} />
        <meshStandardMaterial color="#60a5fa" metalness={0.45} roughness={0.35} />
      </mesh>
    </group>
  );
};

export default FloatingShapes;
