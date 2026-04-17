import { useState } from 'react';
import { motion } from 'motion/react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Terminal, Cpu, Ghost } from 'lucide-react';

export default function App() {
  const [score, setScore] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="min-h-screen bg-cyber-black text-white selection:bg-neon-magenta selection:text-white flex flex-col items-center justify-center p-4 relative">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-grid-white\/5 pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-neon-cyan via-neon-magenta to-neon-lime opacity-50" />
      
      <div className="z-10 w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Stats / Header (LG Screen) */}
        <div className="lg:col-span-3 space-y-8 flex flex-col h-full justify-center">
          <div className="space-y-2">
            <motion.div 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="flex items-center gap-2 text-neon-magenta font-display text-xs tracking-widest uppercase"
            >
              <Cpu className="w-4 h-4" />
              <span>System.Initialize</span>
            </motion.div>
            <h1 className="text-5xl lg:text-6xl font-display font-black tracking-tighter italic">
              NEON<br />
              <span className="text-neon-cyan">RHYTHM</span><br />
              SNAKE
            </h1>
          </div>

          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="p-6 border border-white/10 rounded-xl bg-white/5 backdrop-blur-md neon-glow-cyan"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs uppercase tracking-tighter text-white/40">Realtime Score</span>
              <Terminal className="w-4 h-4 text-neon-cyan opacity-50" />
            </div>
            <div className="text-5xl font-display font-black text-neon-cyan transition-all duration-300">
              {score.toString().padStart(4, '0')}
            </div>
          </motion.div>

          {/* Tips */}
          <div className="hidden lg:block space-y-4 opacity-50 hover:opacity-100 transition-opacity">
            <div className="flex gap-3 items-center text-xs">
              <Ghost className="w-4 h-4 text-neon-magenta" />
              <p>Arrows To Navigate</p>
            </div>
            <div className="h-[1px] bg-white/10 w-full" />
            <p className="text-[10px] leading-relaxed font-mono uppercase">
              // Neural-link established. Ensure audio synthesis is active for maximum focus.
              <br />// Proceed with caution in the grid.
            </p>
          </div>
        </div>

        {/* Center: The Game */}
        <div className="lg:col-span-6 flex items-center justify-center">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="w-full"
          >
            <SnakeGame onScoreChange={setScore} isPlaying={isPlaying} />
          </motion.div>
        </div>

        {/* Right: Music Player */}
        <div className="lg:col-span-3 flex items-center justify-center">
          <motion.div
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="w-full bg-white/5 p-6 rounded-3xl border border-white/10 backdrop-blur-xl relative overflow-hidden"
          >
            {/* Subtle background glow for player */}
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-neon-magenta/10 blur-[100px] rounded-full" />
            <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-neon-cyan/10 blur-[100px] rounded-full" />
            
            <MusicPlayer onPlayStateChange={setIsPlaying} />
          </motion.div>
        </div>
      </div>

      {/* Footer Branding */}
      <footer className="mt-12 text-[10px] font-display uppercase tracking-[0.5em] text-white/20 whitespace-nowrap">
        CYBER_CORP // DATA_STREAM_V.2.4.0
      </footer>
    </div>
  );
}
