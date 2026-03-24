/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Moon, 
  TreePine, 
  Wind, 
  BarChart3, 
  User, 
  Mail, 
  Lock, 
  Sparkles, 
  ChevronRight, 
  Check, 
  History, 
  Coffee, 
  CloudRain, 
  Waves, 
  Flower2, 
  Zap,
  X,
  AlertTriangle,
  Vibrate,
  LogOut,
  Settings
} from 'lucide-react';

// --- Types ---

type Screen = 'LOGIN' | 'FOREST' | 'ZEN' | 'SLEEP' | 'WAKEUP' | 'STATS';

interface Spirit {
  id: string;
  name: string;
  icon: React.ReactNode;
  color: string;
  unlocked: boolean;
}

interface Ritual {
  id: string;
  title: string;
  completed: boolean;
  icon: React.ReactNode;
}

// --- Constants ---

const SPIRITS: Spirit[] = [
  { id: '1', name: 'Lumina Sprite', icon: <Flower2 className="w-6 h-6" />, color: 'text-primary', unlocked: true },
  { id: '2', name: 'Dew Bunny', icon: <Sparkles className="w-6 h-6" />, color: 'text-secondary', unlocked: true },
  { id: '3', name: 'Storm Weaver', icon: <Wind className="w-6 h-6" />, color: 'text-tertiary', unlocked: true },
  { id: '4', name: 'Midnight Owl', icon: <Moon className="w-6 h-6" />, color: 'text-on-surface-variant', unlocked: false },
];

const INITIAL_RITUALS: Ritual[] = [
  { id: '1', title: 'Digital Sunset at 9 PM', completed: true, icon: <History className="w-4 h-4" /> },
  { id: '2', title: '10 Min Meditation', completed: false, icon: <Wind className="w-4 h-4" /> },
  { id: '3', title: 'No Caffeine after 2 PM', completed: true, icon: <Coffee className="w-4 h-4" /> },
  { id: '4', title: 'Herbal Tea Ritual', completed: false, icon: <Coffee className="w-4 h-4" /> },
];

// --- Components ---

const GlassCard = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`glass-morphism rounded-3xl p-6 ${className}`}>
    {children}
  </div>
);

const BottomNav = ({ currentScreen, setScreen }: { currentScreen: Screen; setScreen: (s: Screen) => void }) => {
  const navItems = [
    { id: 'FOREST', label: 'Forest', icon: <TreePine className="w-6 h-6" /> },
    { id: 'ZEN', label: 'Zen', icon: <Wind className="w-6 h-6" /> },
    { id: 'SLEEP', label: 'Sleep', icon: <Moon className="w-6 h-6" /> },
    { id: 'STATS', label: 'Stats', icon: <BarChart3 className="w-6 h-6" /> },
    { id: 'STATS', label: 'Spirit', icon: <User className="w-6 h-6" />, isSpirit: true },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 py-3 bg-background/60 backdrop-blur-2xl rounded-t-[3rem] shadow-[0_-8px_30px_rgba(6,14,32,0.5)]">
      {navItems.map((item) => {
        const isActive = currentScreen === item.id || (item.isSpirit && currentScreen === 'STATS');
        return (
          <button
            key={item.label}
            onClick={() => setScreen(item.id as Screen)}
            className={`flex flex-col items-center justify-center p-2 transition-all duration-500 rounded-full ${
              isActive 
                ? 'bg-primary/20 text-tertiary shadow-[0_0_20px_rgba(168,180,255,0.3)] scale-110' 
                : 'text-on-surface-variant/50 hover:text-secondary'
            }`}
          >
            {item.icon}
            <span className="text-[10px] uppercase tracking-[0.1em] font-medium mt-1">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
};

// --- Screens ---

const LoginScreen = ({ onLogin }: { onLogin: () => void }) => (
  <div className="min-h-screen flex flex-col justify-center items-center px-6 relative overflow-hidden">
    <div className="fixed inset-0 z-0 opacity-40 pointer-events-none bg-[url('https://lh3.googleusercontent.com/aida-public/AB6AXuCpuSNLLxmwOFVMhVf5oQnvhMU5W7HS-TY1qkmhswnLamxu3BseldylwSmhOvGe6cwK234WePfZqOCgojouD6S6baNv9fJhWJ-uHMUIz0yT09B_W2ANcSHqNmxXP9khvdqsjgk05Wd1Nh4R73P0stf61i0DGZTjTgML9p4E8K-RdVOnhOfAuqCj64b27M7dB7ZKA56D7AT_qavP-mVkGViZIZRfuQK-ASjVtX70Tbc_384khLPTolTO2xkewwTzrHsYWwfpBZ5gXU0')] bg-cover bg-center"></div>
    
    <motion.header 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center mb-10 z-10"
    >
      <div className="inline-flex items-center justify-center w-20 h-20 bg-surface-container-high rounded-3xl mb-6 glass-morphism">
        <Sparkles className="text-primary w-10 h-10" />
      </div>
      <h1 className="text-4xl font-bold tracking-tight text-on-surface mb-2">Dream Forest</h1>
      <p className="text-on-surface-variant text-lg font-light tracking-wide">Enter the bioluminescent sanctuary</p>
    </motion.header>

    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass-morphism p-8 rounded-3xl w-full max-w-[450px] z-10"
    >
      <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
        <div className="space-y-4">
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant/60 w-5 h-5" />
            <input 
              type="email" 
              placeholder="Email Address"
              className="w-full bg-background/50 border-none rounded-2xl py-4 pl-12 pr-4 text-on-surface placeholder-on-surface-variant/40 focus:ring-2 focus:ring-primary/30 transition-all outline-none"
            />
          </div>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant/60 w-5 h-5" />
            <input 
              type="password" 
              placeholder="Password"
              className="w-full bg-background/50 border-none rounded-2xl py-4 pl-12 pr-4 text-on-surface placeholder-on-surface-variant/40 focus:ring-2 focus:ring-primary/30 transition-all outline-none"
            />
          </div>
        </div>

        <div className="flex items-center justify-between px-1">
          <label className="flex items-center space-x-2 cursor-pointer group">
            <input type="checkbox" className="w-5 h-5 rounded border-none bg-surface-container-highest text-primary focus:ring-0" />
            <span className="text-sm text-on-surface-variant group-hover:text-on-surface transition-colors">Remember me</span>
          </label>
          <button type="button" className="text-sm text-primary hover:text-tertiary transition-colors">Forgot spirits?</button>
        </div>

        <button 
          type="submit"
          className="w-full bg-gradient-to-r from-tertiary/80 to-tertiary text-background font-bold py-4 rounded-full shadow-[0_0_25px_rgba(248,195,255,0.35)] transform active:scale-95 transition-all flex items-center justify-center gap-2"
        >
          Start Your Journey
          <Sparkles className="w-5 h-5" />
        </button>
      </form>

      <div className="mt-10">
        <div className="relative flex items-center justify-center mb-8">
          <div className="w-full border-t border-outline-variant/15"></div>
          <span className="absolute bg-[#0c1934] px-4 text-xs font-medium uppercase tracking-[0.2em] text-on-surface-variant/60">Connect via</span>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <button className="flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-surface-container-highest/40 border border-outline-variant/10 hover:bg-surface-container-highest/60 transition-colors">
            <span className="text-sm font-medium">Google</span>
          </button>
          <button className="flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-surface-container-highest/40 border border-outline-variant/10 hover:bg-surface-container-highest/60 transition-colors">
            <span className="text-sm font-medium">Apple</span>
          </button>
        </div>
      </div>
    </motion.div>

    <footer className="mt-8 text-center z-10">
      <p className="text-on-surface-variant">
        New soul in the forest? 
        <button className="text-secondary font-semibold ml-1 hover:underline">Create an Account</button>
      </p>
    </footer>
  </div>
);

const ForestScreen = ({ onStartSleep }: { onStartSleep: () => void }) => (
  <div className="pt-24 pb-32 px-6 flex flex-col items-center min-h-screen relative">
    <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 py-4 bg-gradient-to-b from-background to-transparent">
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-full bg-surface-container-high border border-outline-variant/15 overflow-hidden">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDq_DWdYQHiEjajNNXxV2ywUy2ucXypOe_5T8TbNvuPlzp0wKfwsesmiCQBrKcga7FBg1qPYQQ3ZWtVQ3i3HcKU0oUWOIHkCY1yclDdGHf_zvO_k1hGFTv9LzniFiHYVRIjVc4_Q361a5umfRJFqe6InS6Xb_sKVQ23oLbhRHT1UIDYGxM2U04MYnt2i_PN8TdGcv92EL-swqrimlbtNzeUIImRkz_XaQm7dw_tquge3iDecC3c52ukh46l-9D71hMblVzA7102TZ4" 
            alt="Profile" 
            className="w-full h-full object-cover"
          />
        </div>
        <h1 className="text-2xl font-light text-primary drop-shadow-[0_0_10px_rgba(168,180,255,0.5)]">Dream Forest</h1>
      </div>
      <div className="flex items-center gap-3 bg-surface-container-low/40 backdrop-blur-md px-4 py-2 rounded-full border border-outline-variant/10">
        <div className="flex items-center gap-1.5">
          <Flower2 className="text-secondary w-4 h-4" />
          <span className="text-sm font-medium">420 Dew</span>
        </div>
        <div className="w-[1px] h-4 bg-outline-variant/20"></div>
        <div className="flex items-center gap-1.5">
          <Sparkles className="text-tertiary w-4 h-4" />
          <span className="text-sm font-medium">LVL 12</span>
        </div>
      </div>
    </header>

    <div className="relative w-full max-w-md aspect-square flex items-center justify-center mb-12">
      <div className="absolute inset-0 bg-primary/5 blur-[100px] rounded-full"></div>
      <div className="relative z-10 w-full h-full flex items-center justify-center">
        <svg className="absolute w-full h-full -rotate-90 scale-110" viewBox="0 0 100 100">
          <circle className="text-surface-container-high" cx="50" cy="50" fill="none" r="45" stroke="currentColor" strokeWidth="0.5"></circle>
          <circle cx="50" cy="50" fill="none" r="45" stroke="url(#gradient-progress)" strokeDasharray="210 282" strokeLinecap="round" strokeWidth="2"></circle>
          <defs>
            <linearGradient id="gradient-progress" x1="0%" x2="100%" y1="0%" y2="0%">
              <stop offset="0%" stopColor="#a8b4ff"></stop>
              <stop offset="100%" stopColor="#89d4cd"></stop>
            </linearGradient>
          </defs>
        </svg>
        <motion.div 
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="relative w-72 h-72"
        >
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuD48A91HVXnyhlZpnJZY_FXJfqboYXij7kuLufY66ZaJ-hf-vq97WioILnXyo63_OW0qX43OueDMBgyUjSgwfV3YYdlvzZBBlrATwAhovwvWaIfZx0sSHXl09sOo1PptfKXCD1g1WeuOJDy3inSlU9WjgStsnEP16uKqh1igGa-ZGded1zXqzxxLHgBIAeiqfHs6Gn4oogxQbYH6A5iv0qWjioDHWRH689cDsktJi-mdZOeTQVbJG8lK7vIQSd-L_WsdxmDncaaL64" 
            alt="Dream Forest Island" 
            className="w-full h-full object-contain drop-shadow-[0_0_30px_rgba(168,180,255,0.3)]"
          />
        </motion.div>
      </div>
      <div className="absolute -bottom-4 bg-surface-container-high/60 backdrop-blur-xl px-8 py-3 rounded-2xl border border-outline-variant/10 text-center shadow-2xl">
        <p className="text-[10px] uppercase tracking-[0.2em] text-on-surface-variant font-semibold mb-1">Target Rest</p>
        <p className="text-xl font-light tracking-widest text-primary">11:00 PM <span className="text-on-surface-variant/40 mx-2">—</span> 07:00 AM</p>
      </div>
    </div>

    <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
      <GlassCard className="relative overflow-hidden group">
        <h3 className="text-lg font-light tracking-wide text-secondary mb-4">Spirit Harmony</h3>
        <div className="flex items-end gap-4 mb-6">
          <span className="text-5xl font-extralight tracking-tighter">84%</span>
          <span className="text-on-surface-variant text-sm pb-2">Optimal Growth</span>
        </div>
        <div className="w-full h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-primary to-secondary w-[84%] rounded-full relative">
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full blur-md opacity-60"></div>
          </div>
        </div>
      </GlassCard>

      <GlassCard className="flex flex-col justify-center bg-surface-container-highest/40">
        <Sparkles className="text-tertiary mb-4 w-6 h-6" />
        <p className="text-lg font-light leading-relaxed italic text-on-surface/80">"The forest grows most beautifully when the mind is at rest."</p>
        <p className="mt-4 text-xs uppercase tracking-widest text-on-surface-variant">Celestial Whisper</p>
      </GlassCard>
    </div>

    <div className="w-full max-w-4xl flex flex-wrap gap-4 py-8">
      {['Recent Dreams', 'Ambience: Rainfall', 'Mindfulness'].map((label, i) => (
        <button key={label} className="px-6 py-3 rounded-full bg-surface-container-high/40 border border-outline-variant/10 flex items-center gap-3 hover:bg-surface-container-high transition-colors">
          {i === 0 && <Moon className="w-4 h-4 text-primary" />}
          {i === 1 && <Waves className="w-4 h-4 text-secondary" />}
          {i === 2 && <Wind className="w-4 h-4 text-tertiary" />}
          <span className="text-sm font-medium tracking-wide">{label}</span>
        </button>
      ))}
    </div>

    <button 
      onClick={onStartSleep}
      className="fixed bottom-28 z-40 bg-gradient-to-br from-tertiary to-primary-container text-background px-10 py-5 rounded-full shadow-[0_8px_32px_rgba(248,195,255,0.3)] flex items-center gap-3 hover:scale-105 transition-transform duration-500 group"
    >
      <Moon className="w-6 h-6 group-hover:rotate-12 transition-transform" />
      <span className="text-lg font-semibold tracking-wide">Ready to Sleep</span>
    </button>
  </div>
);

const ZenScreen = () => (
  <div className="pt-24 pb-32 px-6 flex flex-col items-center min-h-screen">
    <div className="text-center mb-12">
      <h1 className="text-4xl font-light tracking-tight text-on-surface mb-2">Relax Your Mind</h1>
      <p className="text-on-surface-variant font-light tracking-wide">Prepare your spirit for the deep forest</p>
    </div>

    <div className="relative flex items-center justify-center mb-16 w-full aspect-square max-w-[320px]">
      <motion.div 
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 rounded-full border border-primary/10"
      ></motion.div>
      <motion.div 
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute inset-4 rounded-full border border-primary/20"
      ></motion.div>
      <motion.div 
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute inset-8 rounded-full border border-secondary/20"
      ></motion.div>
      
      <div className="relative w-48 h-48 rounded-full bg-gradient-to-br from-primary/30 to-secondary/30 backdrop-blur-3xl flex flex-col items-center justify-center bioluminescent-glow border border-white/10">
        <span className="text-primary font-medium tracking-widest uppercase text-xs mb-1">Inhale</span>
        <Wind className="text-secondary w-10 h-10" />
      </div>
    </div>

    <div className="w-full space-y-4 mb-12">
      <h2 className="text-xs uppercase tracking-[0.2em] text-on-surface-variant font-semibold px-2">Background Ambience</h2>
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Rain', icon: <CloudRain className="w-6 h-6" />, active: false },
          { label: 'Forest', icon: <TreePine className="w-6 h-6" />, active: true },
          { label: 'Waves', icon: <Waves className="w-6 h-6" />, active: false },
        ].map((item) => (
          <button 
            key={item.label}
            className={`flex flex-col items-center justify-center gap-3 p-6 rounded-3xl transition-all duration-500 relative overflow-hidden ${
              item.active ? 'bg-surface-container-high shadow-[0_0_20px_rgba(137,212,205,0.15)]' : 'bg-surface-container-low hover:bg-surface-container-high'
            }`}
          >
            {item.active && <div className="absolute inset-0 bg-secondary/10 opacity-50"></div>}
            <div className={`w-12 h-12 rounded-full flex items-center justify-center relative z-10 ${item.active ? 'bg-secondary/30' : 'bg-surface-container-highest'}`}>
              <div className={item.active ? 'text-secondary' : 'text-primary'}>{item.icon}</div>
            </div>
            <span className={`text-sm relative z-10 ${item.active ? 'font-semibold text-secondary' : 'font-medium text-on-surface/70'}`}>{item.label}</span>
          </button>
        ))}
      </div>
    </div>

    <div className="w-full px-4 mb-12">
      <div className="flex justify-between items-end mb-3">
        <span className="text-xs text-on-surface-variant font-light tracking-wide">Preparation progress</span>
        <span className="text-sm text-secondary font-medium">85% Ready</span>
      </div>
      <div className="h-1.5 w-full bg-surface-container rounded-full overflow-hidden">
        <div className="h-full bg-gradient-to-r from-primary to-secondary w-[85%] rounded-full shadow-[0_0_10px_rgba(137,212,205,0.5)]"></div>
      </div>
    </div>

    <button className="w-full py-5 px-8 rounded-full bg-gradient-to-r from-primary to-primary-container text-background font-semibold tracking-wide text-lg shadow-[0_10px_40px_rgba(168,180,255,0.3)] hover:scale-[1.02] active:scale-95 transition-all duration-400 flex items-center justify-center gap-3">
      <span>Begin Sleep Journey</span>
      <Moon className="w-5 h-5" />
    </button>
  </div>
);

const SleepScreen = ({ onWakeUp }: { onWakeUp: () => void }) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden px-6">
      <div className="fixed inset-0 z-0 opacity-30 pointer-events-none bg-[radial-gradient(1px_1px_at_10%_20%,#dee5ff_100%,transparent),radial-gradient(1px_1px_at_30%_50%,#dee5ff_100%,transparent),radial-gradient(2px_2px_at_70%_80%,#a8b4ff_100%,transparent)]"></div>
      
      <div className="text-center mb-12 z-10">
        <h2 className="text-7xl font-thin tracking-widest text-primary drop-shadow-[0_0_15px_rgba(168,180,255,0.4)]">
          {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })}
        </h2>
        <p className="text-on-surface-variant font-light tracking-[0.2em] mt-2 uppercase">Midnight Calm</p>
      </div>

      <div className="relative w-64 h-64 flex items-center justify-center z-10">
        <div className="absolute w-48 h-48 bg-secondary/10 blur-[60px] rounded-full"></div>
        <div className="absolute w-32 h-32 bg-primary/10 blur-[40px] rounded-full"></div>
        <motion.div 
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="relative z-20 flex flex-col items-center"
        >
          <div className="w-1 h-16 bg-gradient-to-t from-secondary to-transparent rounded-full opacity-60"></div>
          <Flower2 className="text-secondary w-12 h-12 -mt-2" />
        </motion.div>
        <div className="absolute inset-0 border border-primary/5 rounded-full animate-[spin_20s_linear_infinite]">
          <div className="absolute -top-1 left-1/2 w-2 h-2 bg-tertiary rounded-full shadow-[0_0_10px_#f8c3ff]"></div>
        </div>
      </div>

      <div className="mt-12 text-center max-w-xs z-10">
        <h3 className="text-2xl font-light text-on-surface mb-2">Dreaming...</h3>
        <p className="text-on-surface-variant font-light">Shhh, your forest is growing.</p>
      </div>

      <div className="mt-16 w-full max-w-sm z-10">
        <div className="bg-surface-container-low/40 backdrop-blur-xl rounded-3xl p-6 border-l-2 border-error-dim/30 shadow-2xl relative overflow-hidden">
          <AlertTriangle className="absolute top-2 right-2 text-error-dim opacity-10 w-16 h-16" />
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-3">
              <AlertTriangle className="text-error-dim w-5 h-5" />
              <span className="text-error-dim text-xs font-bold uppercase tracking-widest">Growth Warning</span>
            </div>
            <p className="text-on-surface/80 text-sm leading-relaxed">
              Opening other apps will cause the seedling to <span className="text-error-dim font-medium">wither</span>! 
              Your focus nourishes the bioluminescent roots.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-10 z-10">
        <button 
          onClick={onWakeUp}
          className="group flex flex-col items-center gap-2"
        >
          <div className="w-14 h-14 rounded-full flex items-center justify-center bg-surface-container-highest border border-outline-variant/30 text-on-surface-variant group-hover:bg-error-dim/10 group-hover:text-error-dim transition-all duration-500">
            <X className="w-6 h-6" />
          </div>
          <span className="text-[10px] uppercase tracking-[0.2em] font-medium text-on-surface-variant group-hover:text-error-dim transition-colors">Quit (Cancel Growth)</span>
        </button>
      </div>
    </div>
  );
};

const WakeUpScreen = ({ onCollect }: { onCollect: () => void }) => {
  const [shaken, setShaken] = useState(false);

  useEffect(() => {
    // Simulate shake detection after 2 seconds
    const timer = setTimeout(() => setShaken(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen morning-gradient flex flex-col items-center justify-between px-6 py-12">
      <div className="w-full max-w-md flex flex-col items-center text-center space-y-8 mt-4">
        <div className="relative">
          <div className="absolute inset-0 bg-tertiary/20 blur-[80px] rounded-full"></div>
          <motion.div 
            animate={!shaken ? { x: [-5, 5, -5] } : {}}
            transition={{ duration: 0.2, repeat: !shaken ? Infinity : 0 }}
            className="relative bg-surface-container-high/40 backdrop-blur-2xl p-10 rounded-3xl border border-white/5 shadow-2xl"
          >
            <Vibrate className={`w-20 h-20 text-tertiary drop-shadow-[0_0_20px_rgba(248,195,255,0.6)] ${!shaken ? 'animate-bounce' : ''}`} />
          </motion.div>
        </div>
        <div className="space-y-3">
          <h1 className="text-5xl font-extrabold tracking-tight text-on-surface leading-tight">
            {shaken ? "Awakened!" : "Shake to Wake!"}
          </h1>
          <p className="text-on-surface-variant text-lg max-w-[280px] mx-auto leading-relaxed">
            {shaken ? "Your morning energy has revealed a companion." : "Infuse the forest with your morning energy to reveal your companion."}
          </p>
        </div>
      </div>

      <AnimatePresence>
        {shaken && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="w-full max-w-md grid grid-cols-1 gap-6 my-10"
          >
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary opacity-20 blur-xl group-hover:opacity-40 transition duration-1000"></div>
              <div className="relative bg-surface-container-low rounded-3xl overflow-hidden p-1 flex flex-col items-center justify-center min-h-[300px]">
                <div className="absolute inset-0 z-0 opacity-40">
                  <img 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDBY2pLPs1JJCxzQ8r7jCt6cjxksMtLTbmdWC7IUqUZ2gcRsfzZQDL2xrt_1XlCNx0H9qpE-3CILnhOIeI38D-vjNn1x0qxPAbOzIn-76vOZMvPkyaI5knEHqJtWX-1x382NaJ1QIUUVeFUc1OJG1YuXk00WfirR15j9nyXxM5iqGkjL51k0wI5yZgZfl9_BQvo12ZdozCegA25P2Wz-iMC9oOIiZTpFDEOpSdm26PWzVA2Xv2X5tlSoovy1UnVX3GLL_Amr6zfNas" 
                    alt="Sunrise Forest" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="relative z-10 flex flex-col items-center text-center p-8 bg-surface-container-highest/60 backdrop-blur-md rounded-2xl border border-white/10 w-[85%]">
                  <div className="w-24 h-24 bg-tertiary-container/30 rounded-full flex items-center justify-center mb-4 bioluminescent-glow">
                    <Flower2 className="w-12 h-12 text-tertiary" />
                  </div>
                  <h3 className="text-xl font-bold text-tertiary tracking-wide">Lumina Sprite</h3>
                  <p className="text-sm text-on-surface/80 mt-2 font-medium uppercase tracking-widest">Companion Emerged</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-1 bg-surface-container-low/50 backdrop-blur-sm p-5 rounded-2xl flex items-center gap-4">
                <Zap className="text-secondary w-6 h-6" />
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase tracking-wider text-on-surface-variant">Energy Gained</span>
                  <span className="text-lg font-bold text-on-surface">+450 XP</span>
                </div>
              </div>
              <div className="flex-none bg-secondary/10 p-5 rounded-2xl border border-secondary/20 flex items-center justify-center">
                <Sparkles className="text-secondary w-6 h-6" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="w-full max-w-md pb-8">
        <button 
          onClick={onCollect}
          disabled={!shaken}
          className={`w-full py-6 rounded-full font-bold text-xl shadow-[0_12px_40px_-12px_rgba(168,180,255,0.5)] transition-all duration-300 flex items-center justify-center gap-3 group ${
            shaken ? 'bg-gradient-to-r from-primary to-primary-container text-background hover:scale-[1.02] active:scale-95' : 'bg-surface-container-highest text-on-surface-variant opacity-50 cursor-not-allowed'
          }`}
        >
          Collect Reward
          <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
};

const StatsScreen = () => (
  <div className="px-6 pt-24 pb-32 space-y-10 max-w-2xl mx-auto min-h-screen">
    <section className="flex flex-col items-center text-center space-y-4">
      <div className="relative">
        <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full"></div>
        <div className="relative w-32 h-32 rounded-full p-1 bg-gradient-to-tr from-primary via-tertiary to-secondary">
          <div className="w-full h-full rounded-full bg-surface-container-low overflow-hidden border-4 border-background">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC5SVfA6Kk09jWznqmaJ6cu440dusDg4qwJmxhcfpKm-pynGMxU89MT4WY_sMdqGp-mnc2Xu5Sorm3Ppm2iv-PHVxY2hRg3B-K5Z6l6KT9YVf6xyM5Lo8UWrf0vackSZg8xZ1YCOzF7m_krV9TQvqmtLfojHIuvEEXCiVCeym_YiEQhn9anFCC_2WzAq9GRgLxUBBjskETDKscg2rHdpntmrgFkQEvDP1EVSU_z4KoCXuSlzk1pdLLVMIqa-eAUPW-n2sIZHmZ43BM" 
              alt="Avatar" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
      <div>
        <h2 className="text-3xl font-extrabold tracking-tight text-on-surface">Spirit Keeper</h2>
        <p className="text-on-surface-variant text-sm tracking-widest uppercase mt-1">Level 24 Dream Weaver</p>
      </div>
    </section>

    <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <GlassCard className="md:col-span-2 relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="flex justify-between items-end mb-8">
          <div>
            <h3 className="text-on-surface-variant text-[10px] uppercase tracking-[0.2em] font-bold">Weekly Rest</h3>
            <p className="text-2xl font-bold text-on-surface">7.4 <span className="text-sm font-normal text-on-surface-variant">avg hrs</span></p>
          </div>
          <div className="flex gap-1">
            <div className="w-1.5 h-4 bg-primary/20 rounded-full"></div>
            <div className="w-1.5 h-6 bg-primary/20 rounded-full"></div>
            <div className="w-1.5 h-3 bg-secondary rounded-full"></div>
          </div>
        </div>
        <div className="flex items-end justify-between h-32 gap-2">
          {[65, 80, 45, 95, 70, 85, 60].map((h, i) => (
            <div key={i} className="flex flex-col items-center flex-1 gap-2">
              <motion.div 
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                className={`w-full rounded-t-lg ${i === 3 ? 'bg-secondary/80 shadow-[0_0_15px_rgba(137,212,205,0.3)]' : 'bg-surface-container-highest'}`}
              ></motion.div>
              <span className={`text-[10px] ${i === 3 ? 'text-secondary font-bold' : 'text-on-surface-variant'}`}>
                {['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}
              </span>
            </div>
          ))}
        </div>
      </GlassCard>

      <div className="bg-tertiary-container/10 border border-outline-variant/10 rounded-3xl p-6 flex flex-col justify-between">
        <Sparkles className="text-tertiary w-8 h-8" />
        <div>
          <h4 className="text-tertiary font-bold text-lg leading-tight">Dream Flow High</h4>
          <p className="text-on-surface-variant text-xs mt-2">Your REM cycles were 12% deeper last night.</p>
        </div>
      </div>
    </section>

    <section>
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold tracking-tight">Collected Spirits</h3>
        <button className="text-primary text-xs font-bold tracking-widest uppercase">View All (12)</button>
      </div>
      <div className="grid grid-cols-4 gap-4">
        {SPIRITS.map((spirit) => (
          <div key={spirit.id} className="aspect-square rounded-2xl bg-surface-container flex items-center justify-center relative group overflow-hidden">
            {spirit.unlocked ? (
              <>
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity bg-current ${spirit.color}`}></div>
                <div className={spirit.color}>{spirit.icon}</div>
              </>
            ) : (
              <Lock className="text-on-surface-variant/30 w-6 h-6" />
            )}
          </div>
        ))}
      </div>
    </section>

    <section className="bg-surface-container-low rounded-3xl p-8 space-y-6">
      <h3 className="text-lg font-bold">Daily Rituals</h3>
      <div className="space-y-4">
        {INITIAL_RITUALS.map((ritual) => (
          <div key={ritual.id} className="flex items-center justify-between group cursor-pointer">
            <div className="flex items-center gap-4">
              <div className={`w-6 h-6 rounded-md border-2 flex items-center justify-center transition-colors ${
                ritual.completed ? 'border-primary/40 bg-primary/10' : 'border-outline-variant'
              }`}>
                {ritual.completed && <Check className="text-primary w-4 h-4 font-bold" />}
              </div>
              <span className={`font-medium ${ritual.completed ? 'text-on-surface' : 'text-on-surface-variant'}`}>
                {ritual.title}
              </span>
            </div>
            <div className="text-on-surface-variant/40 group-hover:text-primary transition-colors">
              {ritual.icon}
            </div>
          </div>
        ))}
      </div>
    </section>
  </div>
);

// --- Main App ---

export default function App() {
  const [screen, setScreen] = useState<Screen>('LOGIN');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Handle back button/navigation logic
  useEffect(() => {
    if (screen === 'LOGIN' && isLoggedIn) {
      setScreen('FOREST');
    }
  }, [isLoggedIn, screen]);

  const renderScreen = () => {
    switch (screen) {
      case 'LOGIN':
        return <LoginScreen onLogin={() => { setIsLoggedIn(true); setScreen('FOREST'); }} />;
      case 'FOREST':
        return <ForestScreen onStartSleep={() => setScreen('SLEEP')} />;
      case 'ZEN':
        return <ZenScreen />;
      case 'SLEEP':
        return <SleepScreen onWakeUp={() => setScreen('WAKEUP')} />;
      case 'WAKEUP':
        return <WakeUpScreen onCollect={() => setScreen('FOREST')} />;
      case 'STATS':
        return <StatsScreen />;
      default:
        return <ForestScreen onStartSleep={() => setScreen('SLEEP')} />;
    }
  };

  return (
    <div className="min-h-screen bg-background text-on-surface selection:bg-primary/30 overflow-x-hidden no-scrollbar">
      <AnimatePresence mode="wait">
        <motion.div
          key={screen}
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -10 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
        >
          {renderScreen()}
        </motion.div>
      </AnimatePresence>

      {isLoggedIn && screen !== 'SLEEP' && screen !== 'WAKEUP' && (
        <BottomNav currentScreen={screen} setScreen={setScreen} />
      )}

      {/* Ambient Decoration */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-20 overflow-hidden">
        <div className="absolute top-[10%] left-[-10%] w-[60%] h-[40%] bg-primary/5 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[20%] right-[-10%] w-[50%] h-[50%] bg-secondary/5 rounded-full blur-[120px]"></div>
      </div>
    </div>
  );
}
