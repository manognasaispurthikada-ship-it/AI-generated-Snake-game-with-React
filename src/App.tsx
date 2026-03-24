import React from 'react';
import { motion } from 'motion/react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Terminal, Cpu, Activity } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-cyan-500 font-pixel selection:bg-magenta-500/30 overflow-hidden relative">
      {/* Background Effects */}
      <div className="absolute inset-0 static-noise pointer-events-none z-0" />
      <div className="absolute inset-0 bg-[radial-gradient(#ff00ff11_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none z-0" />
      
      {/* Screen Tearing Simulation */}
      <div className="absolute top-1/4 left-0 w-full h-[1px] bg-magenta-500/20 animate-[noise_0.1s_infinite] pointer-events-none" />
      <div className="absolute top-3/4 left-0 w-full h-[1px] bg-cyan-500/20 animate-[noise_0.15s_infinite] pointer-events-none" />

      <main className="relative z-10 container mx-auto px-4 py-8 min-h-screen flex flex-col items-center justify-center gap-12">
        {/* Header */}
        <header className="text-center space-y-4">
          <motion.div 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="flex flex-col items-center justify-center gap-4"
          >
            <div className="p-4 bg-black border-4 border-magenta-500 shadow-[4px_4px_0px_#00ffff] animate-pulse">
              <Terminal className="text-cyan-400" size={32} />
            </div>
            <h1 className="text-4xl font-black tracking-tighter uppercase glitch-text" data-text="NEON_RHYTHM_OS">
              NEON_RHYTHM_OS
            </h1>
          </motion.div>
          <div className="flex items-center justify-center gap-4 text-[8px] text-magenta-500 animate-[noise_0.5s_infinite]">
            <span>[SYS_STATUS: UNSTABLE]</span>
            <span>[KERNEL_VER: 0.9.4-BETA]</span>
          </div>
        </header>

        {/* Main Content Grid */}
        <div className="w-full flex flex-col lg:flex-row items-center lg:items-start justify-center gap-12">
          {/* Left Sidebar - Machine Stats */}
          <motion.div 
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="hidden xl:flex flex-col gap-6 w-64"
          >
            <div className="p-6 bg-black border-2 border-cyan-900 shadow-[4px_4px_0px_#ff00ff22] space-y-4">
              <div className="flex items-center gap-2 text-cyan-400">
                <Cpu size={14} />
                <span className="text-[8px] font-bold uppercase tracking-widest">PROC_LOAD</span>
              </div>
              <div className="space-y-4">
                {[1, 2, 3].map(i => (
                  <div key={i} className="h-1 w-full bg-cyan-900/20">
                    <motion.div 
                      className="h-full bg-cyan-500"
                      animate={{ width: [`${Math.random() * 100}%`, `${Math.random() * 100}%`] }}
                      transition={{ repeat: Infinity, duration: 1 }}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 bg-black border-2 border-magenta-900 shadow-[4px_4px_0px_#00ffff22] space-y-4">
              <div className="flex items-center gap-2 text-magenta-400">
                <Activity size={14} />
                <span className="text-[8px] font-bold uppercase tracking-widest">MEM_DUMP</span>
              </div>
              <div className="font-mono text-[6px] text-magenta-500/50 break-all leading-tight">
                0x4F 0x2A 0xBC 0x11 0x00 0xFF 0xDE 0xAD 0xBE 0xEF 0x44 0x22 0x11 0x00 0xAA 0xBB 0xCC 0xDD 0xEE 0xFF
              </div>
            </div>
          </motion.div>

          {/* Center - Snake Game */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="relative"
          >
            <div className="absolute -inset-4 border-2 border-cyan-500/20 animate-pulse pointer-events-none" />
            <SnakeGame />
          </motion.div>

          {/* Right Sidebar - Music Player */}
          <motion.div 
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col gap-8"
          >
            <MusicPlayer />
            
            {/* Machine Log */}
            <div className="p-6 bg-black border-2 border-cyan-900 shadow-[4px_4px_0px_#ff00ff22] space-y-4">
              <h4 className="text-[8px] font-bold uppercase tracking-widest text-cyan-900">LOG_OUTPUT</h4>
              <div className="space-y-1 font-pixel text-[6px] text-magenta-500/70">
                <p>&gt; BOOT_SEQ_INIT...</p>
                <p>&gt; OVERRIDE_UI_PROTOCOL...</p>
                <p>&gt; GLITCH_ENGINE_ENGAGED</p>
                <p>&gt; WARNING: MEMORY_LEAK_DETECTED</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <footer className="mt-auto pt-12 text-cyan-900 text-[8px] font-pixel uppercase tracking-[0.5em] animate-pulse">
          TERMINAL_ID: 0x7F2A // CONNECTION_SECURE: FALSE
        </footer>
      </main>
    </div>
  );
}
