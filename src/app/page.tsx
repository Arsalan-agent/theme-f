"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion'; // Motion components import kiye

const Page = () => {
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  // Animation Variants for re-usability
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* --- Background --- */}
      <div className="absolute inset-0 z-0 bg-[#0a0f1a]">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-blue-600/20 blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-sky-500/20 blur-[120px] animate-pulse delay-700"></div>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '50px 50px' }}></div>
      </div>

      <figure className="relative z-10 p-8 min-h-screen flex flex-col items-center">
        
        {/* --- 1. Login & Register Buttons (Motion) --- */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="absolute top-6 right-8 flex gap-4 z-20"
        >
          <button 
            onClick={() => { setShowLogin(true); setShowRegister(false); }}
            className="px-6 py-2 text-white font-medium border border-white/10 rounded-full bg-white/5 backdrop-blur-xl hover:bg-white/20 transition-all duration-300 shadow-xl"
          >
            Login
          </button>
          <button 
            onClick={() => { setShowRegister(true); setShowLogin(false); }}
            className="px-6 py-2 text-white font-bold rounded-full bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-500 hover:to-blue-500 transition-all duration-300 shadow-[0_0_20px_rgba(56,189,248,0.3)]"
          >
            Register
          </button>
        </motion.div>

        {/* --- 2. Profile Section (Motion) --- */}
        <motion.div 
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 125, delay: 0.2 }}
          className="mt-12 group cursor-pointer"
        >
          <img 
            className="w-32 h-32 rounded-full mx-auto border-4 border-sky-500/50 object-cover shadow-[0_0_30px_rgba(56,189,248,0.4)] transition-transform duration-500 group-hover:scale-110" 
            src="/azz.JPG" 
            alt="Profile" 
          />
        </motion.div>
      
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center mt-6"
        >
          <figcaption className="flex justify-center gap-2 text-3xl">
            <span className="text-sky-400 font-black tracking-tighter italic">A...Z</span>
            <span className="text-white font-black tracking-tighter italic">AGENT</span>
          </figcaption>
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: 80 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="h-1 bg-sky-500 mx-auto mt-2 rounded-full"
          ></motion.div>
        </motion.div>

        {/* --- 3. Content Boxes (Motion with Stagger effect) --- */}
        <div className="flex flex-wrap justify-center items-stretch w-full px-10 gap-8 mt-16 max-w-6xl">
           {/* Intro Box */}
           <motion.div 
             variants={fadeInUp}
             initial="hidden"
             animate="visible"
             transition={{ duration: 0.6, delay: 0.8 }}
             whileHover={{ y: -10 }}
             className="bg-slate-900/40 backdrop-blur-2xl text-white flex-1 min-w-[300px] border border-white/10 p-8 rounded-[2rem] shadow-2xl hover:border-sky-500/50 transition-colors"
           >
            <h2 className="text-2xl font-bold text-sky-400 mb-4 flex items-center gap-2">
              <span className="w-8 h-[2px] bg-sky-400"></span> Intro
            </h2>
            <p className="text-slate-300 leading-relaxed">
              Crafting high-performance digital experiences with precision and speed. 
              Our systems are built to scale, adapt, and lead the future of web tech.
            </p>
          </motion.div>

          {/* Info Box */}
          <motion.div 
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6, delay: 1.0 }}
            whileHover={{ y: -10 }}
            className="bg-slate-900/40 backdrop-blur-2xl text-white flex-1 min-w-[300px] border border-white/10 p-8 rounded-[2rem] shadow-2xl hover:border-sky-500/50 transition-colors"
          >
            <h2 className="text-2xl font-bold text-sky-400 mb-4 flex items-center gap-2">
              <span className="w-8 h-[2px] bg-sky-400"></span> Agent Info
            </h2>        
            <p className="text-white font-bold text-2xl mb-1 tracking-wide">Arsalan Zafar</p>
            <p className="text-sky-400 text-sm font-mono">ID: AGENT-008-AZ</p>
          </motion.div>
        </div> 

        {/* --- Modals (With AnimatePresence for smooth close) --- */}
        <AnimatePresence>
          {(showLogin || showRegister) && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0a0f1a]/80 backdrop-blur-md p-4"
            >
              <motion.div 
                initial={{ scale: 0.9, y: 20, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                exit={{ scale: 0.9, y: 20, opacity: 0 }}
                className="bg-slate-900 border border-white/10 p-8 rounded-[2.5rem] w-full max-w-md relative shadow-[0_0_50px_rgba(0,0,0,0.5)]"
              >
                <button onClick={() => {setShowLogin(false); setShowRegister(false)}} className="absolute top-6 right-6 text-slate-400 hover:text-white transition-colors text-xl">✕</button>
                <h2 className="text-3xl font-black text-white mb-8 text-center italic tracking-widest uppercase">
                  {showLogin ? 'Access Portal' : 'Join Agency'}
                </h2>
                <form className="flex flex-col gap-5">
                  {showRegister && <input type="text" placeholder="Username" className="bg-white/5 border border-white/10 p-4 rounded-2xl text-white focus:border-sky-500 outline-none transition-all" />}
                  <div className="relative group">
                     <input type="text" placeholder="Email / Phone" className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl text-white focus:border-sky-500 outline-none transition-all" />
                     {showRegister && <button type="button" className="absolute right-3 top-3 bg-sky-600 text-[10px] px-3 py-1.5 rounded-xl font-bold hover:bg-sky-500">SEND CODE</button>}
                  </div>
                  {showRegister && <input type="text" placeholder="Verification Code" className="bg-white/5 border border-white/10 p-4 rounded-2xl text-white focus:border-sky-500 outline-none transition-all" />}
                  <input type="password" placeholder="Password" className="bg-white/5 border border-white/10 p-4 rounded-2xl text-white focus:border-sky-500 outline-none transition-all" />
                  {showRegister && <input type="password" placeholder="Confirm Secret" className="bg-white/5 border border-white/10 p-4 rounded-2xl text-white focus:border-sky-500 outline-none transition-all" />}
                  {showLogin && <div className="text-right"><a href="#" className="text-sky-500 text-xs hover:text-sky-300 underline decoration-sky-500/30">Lost credentials?</a></div>}
                  <button className="bg-gradient-to-r from-sky-600 to-blue-600 text-white font-black py-4 rounded-2xl hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg shadow-sky-500/20 uppercase tracking-widest mt-4">
                    {showLogin ? 'Authenticate' : 'Register Now'}
                  </button>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </figure>
    </div>
  )
}

export default Page;