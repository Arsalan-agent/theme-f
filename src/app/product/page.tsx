"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { 
  BrainCircuit, 
  ShieldCheck, 
  MessageSquareCode, 
  Image as LucideImage, 
  BarChart3, 
  Globe2 
} from 'lucide-react';

const ProductsPage = () => {
  // 6 AI Products Data
  const aiProducts = [
    {
      title: "Neural Vision",
      desc: "Advanced object detection and image analysis powered by deep learning.",
      icon: <BrainCircuit className="text-sky-400" />,
      glow: "group-hover:shadow-sky-500/50"
    },
    {
      title: "Cyber Shield",
      desc: "AI-driven threat detection that evolves to protect your digital assets.",
      icon: <ShieldCheck className="text-purple-400" />,
      glow: "group-hover:shadow-purple-500/50"
    },
    {
      title: "Code Assistant",
      desc: "Smart autocomplete and bug detection for high-speed development.",
      icon: <MessageSquareCode className="text-emerald-400" />,
      glow: "group-hover:shadow-emerald-500/50"
    },
    {
      title: "Gen-Art Studio",
      desc: "Transform text prompts into stunning 8K visual masterpieces instantly.",
      icon: <LucideImage className="text-pink-400" />,
      glow: "group-hover:shadow-pink-500/50"
    },
    {
      title: "Data Pulse",
      desc: "Real-time predictive analytics for market trends and business growth.",
      icon: <BarChart3 className="text-orange-400" />,
      glow: "group-hover:shadow-orange-500/50"
    },
    {
      title: "Global Sync",
      desc: "Instant AI translation and localization for worldwide reach.",
      icon: <Globe2 className="text-blue-400" />,
      glow: "group-hover:shadow-blue-500/50"
    }
  ];

  // Container Animation
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  // Box Animation
  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } }
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white p-8 md:p-16">
      {/* Background Orbs */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[20%] right-[-10%] w-[400px] h-[400px] bg-blue-600/10 blur-[120px] rounded-full animate-pulse"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-purple-600/10 blur-[120px] rounded-full animate-pulse delay-1000"></div>
      </div>

      <header className="relative z-10 text-center mb-20">
        <motion.h1 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-4xl md:text-6xl font-black mb-4 tracking-tighter"
        >
          AI PRODUCT <span className="text-sky-500 italic">ECOSYSTEM</span>
        </motion.h1>
        <p className="text-slate-400 max-w-xl mx-auto">
          Explore our suite of next-generation artificial intelligence tools designed to amplify human potential.
        </p>
      </header>

      {/* Products Grid */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto"
      >
        {aiProducts.map((product, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            whileHover={{ y: -12, scale: 1.02 }}
            className="group relative bg-slate-900/40 backdrop-blur-xl border border-white/10 p-8 rounded-[2.5rem] transition-all duration-300 hover:border-white/20 hover:bg-slate-900/60 shadow-2xl overflow-hidden"
          >
            {/* Hover Glow Effect */}
            <div className={`absolute -inset-px rounded-[2.5rem] transition-all duration-500 opacity-0 group-hover:opacity-100 blur-xl ${product.glow}`}></div>

            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-6 border border-white/5 group-hover:scale-110 transition-transform duration-500">
                {product.icon}
              </div>
              
              <h3 className="text-2xl font-bold mb-3 tracking-tight group-hover:text-sky-400 transition-colors">
                {product.title}
              </h3>
              
              <p className="text-slate-400 leading-relaxed text-sm mb-6">
                {product.desc}
              </p>

              <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/50 group-hover:text-white transition-all">
                Learn More 
                <span className="w-8 h-[1px] bg-white/20 group-hover:w-12 group-hover:bg-sky-500 transition-all duration-300"></span>
              </button>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <footer className="relative z-10 mt-24 text-center">
        <button className="px-10 py-4 rounded-full bg-gradient-to-r from-sky-600 to-blue-600 font-bold hover:shadow-[0_0_30px_rgba(56,189,248,0.4)] transition-all">
          View All Technologies
        </button>
      </footer>
    </div>
  );
};

export default ProductsPage;