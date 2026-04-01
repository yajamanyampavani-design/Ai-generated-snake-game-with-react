import React, { useRef, useState, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Terminal } from 'lucide-react';
import { Track } from '../types';

const TRACKS: Track[] = [
  {
    id: '1',
    title: 'SECTOR_01_NOISE',
    artist: 'ALGORITHM_A',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    duration: '6:12',
  },
  {
    id: '2',
    title: 'DATA_CORRUPTION',
    artist: 'NULL_POINTER',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    duration: '7:05',
  },
  {
    id: '3',
    title: 'VOID_TRANSMISSION',
    artist: 'UNKNOWN_HOST',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    duration: '5:44',
  },
];

export function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(() => setIsPlaying(false));
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const playNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const playPrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (audioRef.current) {
      const bounds = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - bounds.left;
      const percentage = x / bounds.width;
      audioRef.current.currentTime = percentage * audioRef.current.duration;
      setProgress(percentage * 100);
    }
  };

  return (
    <div className="bg-dark-gray border-4 border-cyan p-6 w-full max-w-md flex flex-col gap-6 shadow-[-12px_12px_0px_#ff00ff]">
      <div className="flex items-center gap-4 border-b-4 border-magenta pb-4">
        <div className="w-20 h-20 bg-black border-2 border-cyan flex items-center justify-center">
          <Terminal className="text-magenta w-10 h-10 animate-pulse" />
        </div>
        <div className="flex-1 min-w-0">
          <h2 className="text-3xl font-bold text-cyan truncate glitch-text" data-text={currentTrack.title}>
            {currentTrack.title}
          </h2>
          <p className="text-magenta text-xl truncate">SRC: {currentTrack.artist}</p>
        </div>
      </div>

      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={playNext}
      />

      {/* Progress Bar */}
      <div className="flex flex-col gap-2">
        <div 
          className="h-6 bg-black border-2 border-cyan cursor-pointer relative"
          onClick={handleProgressClick}
        >
          <div 
            className="absolute top-0 left-0 h-full bg-magenta"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button 
            onClick={playPrev}
            className="text-cyan hover:text-magenta hover:bg-cyan/20 p-2 border-2 border-transparent hover:border-cyan transition-colors"
          >
            <SkipBack className="w-10 h-10" />
          </button>
          
          <button 
            onClick={togglePlay}
            className="w-20 h-20 bg-black border-4 border-magenta text-magenta flex items-center justify-center hover:bg-magenta hover:text-black transition-colors"
          >
            {isPlaying ? <Pause className="w-10 h-10 fill-current" /> : <Play className="w-10 h-10 fill-current ml-1" />}
          </button>
          
          <button 
            onClick={playNext}
            className="text-cyan hover:text-magenta hover:bg-cyan/20 p-2 border-2 border-transparent hover:border-cyan transition-colors"
          >
            <SkipForward className="w-10 h-10" />
          </button>
        </div>

        <div className="flex items-center gap-2 group">
          <button 
            onClick={() => setIsMuted(!isMuted)}
            className="text-cyan hover:text-magenta transition-colors"
          >
            {isMuted || volume === 0 ? <VolumeX className="w-8 h-8" /> : <Volume2 className="w-8 h-8" />}
          </button>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={isMuted ? 0 : volume}
            onChange={(e) => {
              setVolume(parseFloat(e.target.value));
              setIsMuted(false);
            }}
            className="w-24 h-4 bg-black border-2 border-cyan appearance-none cursor-pointer accent-magenta"
          />
        </div>
      </div>

      {/* Track List */}
      <div className="mt-4 flex flex-col gap-2">
        <h3 className="text-2xl text-cyan mb-2 border-b-2 border-cyan/30 pb-1">&gt; AUDIO_STREAMS</h3>
        {TRACKS.map((track, index) => (
          <button
            key={track.id}
            onClick={() => {
              setCurrentTrackIndex(index);
              setIsPlaying(true);
            }}
            className={`flex items-center justify-between p-3 text-xl border-l-4 transition-colors ${
              index === currentTrackIndex 
                ? 'bg-magenta/20 text-magenta border-magenta' 
                : 'text-cyan border-transparent hover:bg-cyan/10 hover:border-cyan'
            }`}
          >
            <div className="flex items-center gap-3 truncate">
              <span className="opacity-50 w-8">0{index + 1}</span>
              <span className="truncate">{track.title}</span>
            </div>
            {index === currentTrackIndex && isPlaying && (
              <div className="flex gap-1 h-5 items-end">
                <div className="w-3 bg-magenta animate-[bounce_1s_infinite] h-full"></div>
                <div className="w-3 bg-magenta animate-[bounce_1.2s_infinite] h-2/3"></div>
                <div className="w-3 bg-magenta animate-[bounce_0.8s_infinite] h-full"></div>
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
