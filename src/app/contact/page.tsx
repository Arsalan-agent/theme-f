"use client";
import React, { useRef, Suspense, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial, Preload, Float } from '@react-three/drei';
import { motion } from 'framer-motion';
import * as THREE from 'three';

// 1. Enhanced Stars Background (زیادہ ستاروں کے ساتھ)
const StarsBackground = () => {
  const ref = useRef<THREE.Points>(null!);
  const count = 8000; // ستاروں کی تعداد بڑھا دی گئی ہے

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i++) pos[i] = (Math.random() - 0.5) * 15;
    return pos;
  }, []);

  useFrame((state, delta) => {
    ref.current.rotation.x -= delta / 35;
    ref.current.rotation.y -= delta / 40;
  });

  return (
    <Points ref={ref} positions={positions} stride={3}>
      <PointMaterial transparent color="#ffffff" size={0.006} sizeAttenuation depthWrite={false} />
    </Points>
  );
};

// 2. Solar System Component
const SolarSystem = () => {
  const planets = [
    { name: "Sun", color: "#FDB813", size: 0.45, pos: [0, 0, -2.5], speed: 1 },
    { name: "Mercury", color: "#A5A5A5", size: 0.05, pos: [-0.8, 0.5, -0.5], speed: 2 },
    { name: "Venus", color: "#E3BB76", size: 0.08, pos: [0.9, -0.6, 0.2], speed: 1.5 },
    { name: "Earth", color: "#2271B3", size: 0.1, pos: [-1.8, 1.0, -1.2], speed: 1.8 },
    { name: "Mars", color: "#E27B58", size: 0.07, pos: [2.2, 0.8, -1], speed: 2.2 },
    { name: "Jupiter", color: "#D39C7E", size: 0.22, pos: [-2.5, -1.2, -1.5], speed: 1.2 },
    { name: "Saturn", color: "#C5AB6E", size: 0.2, pos: [2.8, -0.9, -1.8], speed: 1.4 },
    { name: "Uranus", color: "#BBE1E4", size: 0.12, pos: [-1.2, 1.5, -0.8], speed: 1.6 },
    { name: "Neptune", color: "#6081FF", size: 0.12, pos: [1.5, -1.5, -0.5], speed: 1.3 },
  ];

  return (
    <>
      {planets.map((planet, i) => (
        <Float key={i} speed={planet.speed} rotationIntensity={1.5} floatIntensity={2}>
          <mesh position={planet.pos as [number, number, number]}>
            <sphereGeometry args={[planet.size, 32, 32]} />
            {planet.name === "Sun" ? (
              <meshStandardMaterial emissive={planet.color} emissiveIntensity={2.5} color={planet.color} />
            ) : (
              <meshStandardMaterial color={planet.color} roughness={0.7} metalness={0.2} />
            )}
          </mesh>
        </Float>
      ))}
    </>
  );
};

const ContactPage = () => {
  return (
    <div className="relative w-full h-screen overflow-hidden bg-[#02040a]">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 3], fov: 75 }}>
          <ambientLight intensity={0.15} />
          <pointLight position={[0, 0, -2.5]} intensity={8} color="#FDB813" /> 
          <Suspense fallback={null}>
            <StarsBackground />
            <SolarSystem />
          </Suspense>
          <Preload all />
        </Canvas>
      </div>

      {/* Content Section */}
      <div className="relative z-10 flex items-center justify-center h-full px-6 pointer-events-none">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          /* Background color and blur removed, only border remains */
          className="bg-transparent border border-white/20 p-10 rounded-3xl w-full max-w-lg shadow-none pointer-events-auto"
        >
          <h2 className="text-4xl font-bold text-white mb-2 text-center">Contact Us</h2>
          <p className="text-slate-400 text-center mb-8">Feel free to reach out to us!</p>

          <form className="flex flex-col gap-5">
            <input 
              type="text" 
              placeholder="Your Name" 
              className="bg-transparent border border-white/20 p-4 rounded-xl text-white outline-none focus:border-[#915eff] transition-all placeholder:text-slate-500"
            />
            <input 
              type="email" 
              placeholder="Your Email" 
              className="bg-transparent border border-white/20 p-4 rounded-xl text-white outline-none focus:border-[#915eff] transition-all placeholder:text-slate-500"
            />
            <textarea 
              placeholder="Your Message" 
              rows={4}
              className="bg-transparent border border-white/20 p-4 rounded-xl text-white outline-none focus:border-[#915eff] transition-all placeholder:text-slate-500"
            />
            <button className="bg-transparent border border-[#915eff] text-[#915eff] font-bold py-4 rounded-xl hover:bg-[#915eff] hover:text-white transition-all">
              Send Message
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default ContactPage;