import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";

const Particles = () => {
  const ref = useRef();

  const positions = useMemo(() => {
    const count = 1200;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      arr[i * 3] = (Math.random() - 0.5) * 24;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 24;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 24;
    }
    return arr;
  }, []);

  useFrame((_, delta) => {
    ref.current.rotation.y += delta * 0.02;
    ref.current.rotation.x += delta * 0.01;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" array={positions} count={positions.length / 3} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial color="#9fd3ff" size={0.03} transparent opacity={0.7} sizeAttenuation depthWrite={false} />
    </points>
  );
};

const ParticleBackground = () => {
  return (
    <div className="pointer-events-none fixed inset-0 z-0">
      <Canvas camera={{ position: [0, 0, 6], fov: 65 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.2} />
        <Particles />
      </Canvas>
    </div>
  );
};

export default ParticleBackground;
