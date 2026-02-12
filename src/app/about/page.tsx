
"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Bot, Cpu, Zap, Shield } from 'lucide-react';
import Link from 'next/link'; // Next.js Navigation k liye zaroori hai

const AIPage = () => {
  const features = [
    { icon: <Cpu className="text-sky-400" />, title: "Neural Networks", desc: "Advanced deep learning models." },
    { icon: <Zap className="text-purple-400" />, title: "Instant Insights", desc: "Real-time data processing." },
    { icon: <Shield className="text-green-400" />, title: "Secure AI", desc: "Enterprise-grade security." },
  ];

  return (
    <div className="min-h-screen bg-[#020617] text-white selection:bg-sky-500/30 overflow-x-hidden">
      
      {/* --- Background Animation (pointer-events-none is key here) --- */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-sky-600/10 blur-[120px] rounded-full animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 blur-[120px] rounded-full animate-pulse delay-1000"></div>
      </div>

      {/* --- Hero Section --- */}
      <section className="relative z-10 pt-20 pb-10 px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }} 
    
        >
          <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">
            Automate Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-purple-500">
              Digital Evolution
            </span>
          </h1>
          <p className="max-w-2xl mx-auto text-slate-400 text-lg md:text-xl mb-10">
            We build next-generation AI agents that streamline operations and unlock potential.
          </p>
         
        </motion.div>
      </section>

      {/* --- Features --- */}
      <section className="relative z-10 py-20 px-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((f, i) => (
            <div key={i} className="p-8 rounded-[2.5rem] bg-slate-900/40 border border-white/5 backdrop-blur-2xl">
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6">
                {f.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{f.title}</h3>
              <p className="text-slate-400 text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AIPage;