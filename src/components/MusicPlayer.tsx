import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music, Radio } from 'lucide-react';
import { Track } from '../types';

const DUMMY_TRACKS: Track[] = [
  {
    id: '1',
    title: 'NEON_DREAMS',
    artist: 'AI_SYNTH',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    cover: 'https://picsum.photos/seed/neon/300/300'
  },
  {
    id: '2',
    title: 'CYBER_PULSE',
    artist: 'DIGITAL_ECHO',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    cover: 'https://picsum.photos/seed/cyber/300/300'
  },
  {
    id: '3',
    title: 'MIDNIGHT_GRID',
    artist: 'RETRO_FUTURE',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    cover: 'https://picsum.photos/seed/grid/300/300'
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleTrackEnd = () => {
    handleNext();
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="w-full max-w-md p-6 bg-black border-4 border-cyan-500 shadow-[8px_8px_0px_#ff00ff] relative overflow-hidden">
      <div className="absolute inset-0 static-noise pointer-events-none" />
      
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleTrackEnd}
      />

      <div className="flex items-center gap-6 relative z-10">
        <div className="relative w-24 h-24 flex-shrink-0 border-2 border-magenta-500 shadow-[4px_4px_0px_#00ffff]">
          <img 
            src={currentTrack.cover} 
            alt={currentTrack.title}
            className="w-full h-full object-cover grayscale contrast-150"
            referrerPolicy="no-referrer"
          />
          {isPlaying && (
            <div className="absolute inset-0 border-2 border-white animate-[noise_0.1s_infinite] opacity-50" />
          )}
        </div>

        <div className="flex-grow overflow-hidden">
          <h3 className="text-cyan-400 font-pixel text-[10px] truncate glitch-text" data-text={currentTrack.title}>
            {currentTrack.title}
          </h3>
          <p className="text-magenta-500 text-[8px] font-pixel mt-2">
            SRC: {currentTrack.artist}
          </p>
          
          <div className="mt-6 flex items-center gap-4">
            <button onClick={handlePrev} className="text-cyan-600 hover:text-cyan-400 transition-colors">
              <SkipBack size={16} />
            </button>
            <button 
              onClick={togglePlay}
              className="w-10 h-10 flex items-center justify-center bg-magenta-500 text-white border-b-4 border-r-4 border-magenta-800 active:border-0 active:translate-x-1 active:translate-y-1 transition-all"
            >
              {isPlaying ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" className="ml-1" />}
            </button>
            <button onClick={handleNext} className="text-cyan-600 hover:text-cyan-400 transition-colors">
              <SkipForward size={16} />
            </button>
          </div>
        </div>
      </div>

      <div className="mt-8 relative z-10">
        <div className="h-2 w-full bg-slate-900 border border-cyan-900 overflow-hidden">
          <motion.div 
            className="h-full bg-magenta-500 shadow-[0_0_10px_#ff00ff]"
            animate={{ width: `${progress}%` }}
            transition={{ type: 'spring', bounce: 0, duration: 0.2 }}
          />
        </div>
        <div className="flex justify-between mt-2">
          <span className="text-[8px] text-cyan-900 font-pixel">00:00</span>
          <div className="flex items-center gap-1 text-magenta-500 animate-pulse">
            <Radio size={8} />
            <span className="text-[8px] font-pixel">STREAM_ACTIVE</span>
          </div>
          <span className="text-[8px] text-cyan-900 font-pixel">99:99</span>
        </div>
      </div>
    </div>
  );
}
