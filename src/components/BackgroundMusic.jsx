import { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export default function BackgroundMusic() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch((err) => console.log(err));
    }
    setIsPlaying(!isPlaying);
  };

  useEffect(() => {
    // Memutar otomatis jika ada trigger event 'play-wedding-music' dari tombol Buka Undangan
    const handlePlaySignal = () => {
      audioRef.current.play().then(() => setIsPlaying(true)).catch((e) => console.log(e));
    };

    window.addEventListener('play-wedding-music', handlePlaySignal);
    return () => window.removeEventListener('play-wedding-music', handlePlaySignal);
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <audio ref={audioRef} src="/wedding.m4a" loop />
      <button
        onClick={togglePlay}
        className={`p-3 md:p-4 rounded-full shadow-xl transition-all duration-500 border backdrop-blur-md text-white ${
          isPlaying 
            ? 'bg-amber-700/80 border-amber-500 animate-[spin_8s_linear_infinite] hover:bg-amber-800' 
            : 'bg-stone-800/80 border-stone-600 hover:bg-stone-900'
        }`}
      >
        {isPlaying ? <Volume2 size={20} /> : <VolumeX size={20} />}
      </button>
    </div>
  );
}