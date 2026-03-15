'use client';
import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { Stars, Float, MeshDistortMaterial, Sphere } from '@react-three/drei';

export default function VercelPortfolio() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  // 3D Zoom Effect
  const heroScale = useTransform(smoothProgress, [0, 0.2], [1, 15]);
  const heroOpacity = useTransform(smoothProgress, [0, 0.1], [1, 0]);

  return (
    <main ref={containerRef} className="relative">
      {/* BACKGROUND LAYER: Vercel-optimized 3D Canvas */}
      <div className="fixed inset-0 z-0 bg-[#020617]">
        <div className="absolute inset-0 grid-bg" />
        <Canvas camera={{ position: [0, 0, 5] }}>
          <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
          <Float speed={5} rotationIntensity={2} floatIntensity={2}>
            <Sphere args={[1, 100, 200]} scale={2}>
              <MeshDistortMaterial color="#C084FC" distort={0.4} speed={2} roughness={0} />
            </Sphere>
          </Float>
        </Canvas>
      </div>

      {/* SECTION 1: HERO (Immersive Entrance) */}
      <section className="relative h-[200vh] flex flex-col items-center">
        <motion.div 
          style={{ scale: heroScale, opacity: heroOpacity }}
          className="sticky top-0 h-screen flex flex-col items-center justify-center text-center z-10"
        >
          <h1 className="text-7xl md:text-9xl font-black tracking-tighter neon-glow">
            YATIN <br /> ANSHAN
          </h1>
          <p className="font-mono text-purple-400 mt-4 tracking-[0.3em]">AI ARCHITECT • NCC LEADER</p>
        </motion.div>
      </section>

      {/* SECTION 2: ABOUT (NCC & ACADEMICS) */}
      <section className="relative min-h-screen py-20 px-6 z-10">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto glass-panel p-12 rounded-[40px]"
        >
          <h2 className="text-4xl font-bold mb-8 italic">Operational Brief</h2>
          <p className="text-xl text-slate-300 leading-relaxed">
            I am a **Computer Science** student at Royal College and 
            **Senior Under Officer** in the NCC. I specialize in bridging high-level 
            leadership with technical research, such as the **Autonix** Rider Safety system.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4 font-mono text-sm text-purple-400">
             <div>// SEMESTER IV CGPI: 9.4</div>
             <div>// NCC B-CERTIFICATE: 2025</div>
          </div>
        </motion.div>
      </section>

      {/* SECTION 3: MISSIONS (Projects) */}
      <section className="relative py-20 px-6 z-10">
        <h2 className="text-5xl font-bold text-center mb-16">Active Missions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {[
            { id: "01", title: "AUTONIX", desc: "AI Driver Drowsiness System", tech: "Python/ML" },
            { id: "02", title: "DAAN-SETU", desc: "Blockchain Donation Protocol", tech: "Web3" },
            { id: "03", title: "PY_OS", desc: "Operating System Simulation", tech: "Python" },
            { id: "04", title: "DHWANI", desc: "Off-Grid Bluetooth Mesh Comms", tech: "Android" }
          ].map((item) => (
            <motion.div 
              key={item.id}
              whileHover={{ scale: 1.05, rotateZ: 1 }}
              className="glass-panel p-8 rounded-3xl group cursor-pointer"
            >
              <div className="text-xs font-mono text-purple-500 mb-2">MISSION_{item.id}</div>
              <h3 className="text-3xl font-bold mb-4">{item.title}</h3>
              <p className="text-slate-400 mb-6">{item.desc}</p>
              <div className="inline-block px-4 py-1 rounded-full border border-purple-500/30 text-xs text-purple-300">
                {item.tech}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SECTION 4: CONTACT */}
      <section className="relative py-32 flex flex-col items-center z-10">
        <h2 className="text-3xl font-mono mb-8 tracking-widest">ESTABLISH CONNECTION</h2>
        <a href="mailto:yatin.a.anchan@gmail.com" className="text-4xl md:text-6xl font-bold hover:text-purple-400 transition-colors underline decoration-purple-500/20">
          yatin.a.anchan@gmail.com
        </a>
      </section>
    </main>
  );
}