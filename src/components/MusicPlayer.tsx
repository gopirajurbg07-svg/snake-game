import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music } from 'lucide-react';

export interface Track {
  id: string;
  title: string;
  artist: string;
  url: string;
  color: string;
}

const TRACKS: Track[] = [
  {
    id: '1',
    title: 'Neural Pulse',
    artist: 'AI Gen // Synthwave-01',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    color: 'neon-cyan',
  },
  {
    id: '2',
    title: 'Neon Drift',
    artist: 'AI Gen // Cyber-Lofi',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    color: 'neon-magenta',
  },
  {
    id: '3',
    title: 'Signal Void',
    artist: 'AI Gen // Industrial-Dark',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
    color: 'neon-lime',
  },
];

interface MusicPlayerProps {
  onPlayStateChange: (isPlaying: boolean) => void;
}

export default function MusicPlayer({ onPlayStateChange }: MusicPlayerProps) {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    onPlayStateChange(isPlaying);
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, onPlayStateChange]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.src = currentTrack.url;
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      }
    }
  }, [currentTrack]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration > 0) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleEnded = () => {
    handleNext();
  };

  return (
    <div className="w-full max-w-sm space-y-6">
      <audio
        ref={audioRef}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />

      {/* Album Art / Visualizer Placeholder */}
      <div className="relative aspect-square w-full rounded-2xl overflow-hidden border border-white/10 neon-glow-magenta group">
        <motion.div 
          key={currentTrack.id}
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="absolute inset-0 bg-gradient-to-br from-cyber-black via-gray-900 to-cyber-black flex items-center justify-center"
        >
          <div className="absolute inset-0 bg-grid-white/5" />
          <Music className={`w-24 h-24 ${currentTrack.color === 'neon-cyan' ? 'text-neon-cyan' : 'text-neon-magenta'} opacity-20`} />
          
          {/* Pulsing circle when playing */}
          {isPlaying && (
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.1, 0.3, 0.1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className={`absolute w-48 h-48 rounded-full border-2 ${currentTrack.color === 'neon-cyan' ? 'border-neon-cyan' : 'border-neon-magenta'}`}
            />
          )}
        </motion.div>
      </div>

      {/* Info */}
      <div className="text-center space-y-1">
        <motion.h3 
          key={`title-${currentTrack.id}`}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-2xl font-display font-black tracking-tight"
        >
          {currentTrack.title}
        </motion.h3>
        <motion.p 
          key={`artist-${currentTrack.id}`}
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-xs uppercase tracking-[0.3em] text-white/40"
        >
          {currentTrack.artist}
        </motion.p>
      </div>

      {/* Progress Bar */}
      <div className="relative h-1 w-full bg-white/5 rounded-full overflow-hidden">
        <motion.div 
          className={`absolute left-0 top-0 h-full ${currentTrack.color === 'neon-cyan' ? 'bg-neon-cyan neon-glow-cyan' : 'bg-neon-magenta neon-glow-magenta'}`}
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between px-4">
        <button 
          onClick={handlePrev}
          className="p-2 hover:bg-white/5 rounded-full transition-colors group"
        >
          <SkipBack className="w-6 h-6 text-white group-hover:text-neon-cyan" />
        </button>

        <button 
          onClick={togglePlay}
          className={`w-14 h-14 rounded-full flex items-center justify-center transition-all ${
            isPlaying ? 'bg-white/10 scale-95' : 'bg-white/10 scale-100'
          } border border-white/20 hover:border-neon-cyan group`}
        >
          {isPlaying ? (
            <Pause className="w-6 h-6 text-white group-hover:text-neon-cyan fill-current" />
          ) : (
            <Play className="w-6 h-6 text-white ml-1 group-hover:text-neon-cyan fill-current" />
          )}
        </button>

        <button 
          onClick={handleNext}
          className="p-2 hover:bg-white/5 rounded-full transition-colors group"
        >
          <SkipForward className="w-6 h-6 text-white group-hover:text-neon-cyan" />
        </button>
      </div>
    </div>
  );
}
