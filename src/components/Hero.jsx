import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { useEffect } from "react";
import FloatingShapes from "./3d/FloatingShapes";
import profileImage from "../../Img/fdecdbbb-9606-4ac9-9301-b2ea540958d0.jpg";

const Hero = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const x = useTransform(mouseX, [-0.5, 0.5], [-20, 20]);
  const y = useTransform(mouseY, [-0.5, 0.5], [20, -20]);

  useEffect(() => {
    const onMove = (event) => {
      mouseX.set(event.clientX / window.innerWidth - 0.5);
      mouseY.set(event.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mouseX, mouseY]);

  return (
    <section id="home" className="section-wrap pt-36">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <motion.div style={{ x, y }} className="space-y-7">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex rounded-full border border-cyan-300/30 bg-cyan-400/10 px-4 py-1 text-sm text-cyan-200"
          >
            Premium Developer Portfolio
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.7 }}
            className="font-display text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl"
          >
            Anubhav Singh 
          </motion.h1>
          <motion.h2
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="text-xl text-cyan-200 sm:text-2xl"
          >
            Full Stack Developer
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="max-w-xl text-white/80"
          >
            I build high-performance digital products with immersive UI, thoughtful architecture,
            and seamless user journeys.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="#projects"
              className="rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-3 font-semibold text-slate-900 transition hover:scale-105"
            >
              View Projects
            </a>
            <a
              href="https://example.com/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="glass-panel px-6 py-3 font-semibold hover:border-cyan-300/70"
            >
              Download Resume
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="glass-panel relative h-[430px] overflow-hidden p-1">
            <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 6], fov: 55 }}>
              <ambientLight intensity={0.9} />
              <pointLight position={[4, 4, 4]} intensity={1.4} color="#5cc8ff" />
              <FloatingShapes />
              <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1.1} />
            </Canvas>
            <img
              src={profileImage}
              alt="Developer portrait"
              className="pointer-events-none absolute bottom-4 left-4 h-28 w-28 rounded-2xl border border-white/30 object-cover shadow-glow"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
