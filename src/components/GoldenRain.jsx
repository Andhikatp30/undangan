import { useState, useEffect } from 'react';

export default function GoldenRain() {
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    // Hujan emas akan aktif mendeteksi event musik menyala (saat tombol buka undangan diklik)
    const handleStartRain = () => {
      setIsMusicPlaying(true);
    };

    window.addEventListener('play-wedding-music', handleStartRain);

    if (isMusicPlaying) {
      const generatedParticles = Array.from({ length: 45 }).map((_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        delay: `${Math.random() * 8}s`,
        duration: `${Math.random() * 6 + 6}s`, // Kecepatan meluncur turun
        size: `${Math.random() * 10 + 4}px`,   // Ukuran bervariasi (Efek 3D Kedalaman)
        opacity: Math.random() * 0.5 + 0.3,
        rotation: `${Math.random() * 360}deg`,
        bgGradient: i % 2 === 0 
          ? 'from-amber-300 to-yellow-500' // Partikel emas berkilau
          : 'from-rose-200 to-amber-100'  // Kelopak bunga mawar/rose gold
      }));
      setParticles(generatedParticles);
    }

    return () => {
      window.removeEventListener('play-wedding-music', handleStartRain);
    };
  }, [isMusicPlaying]);

  if (!isMusicPlaying) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-30 overflow-hidden">
      {particles.map((p) => (
        <div
          key={p.id}
          className={`absolute top-0 rounded-br-full rounded-tl-full bg-gradient-to-tr ${p.bgGradient} animate-fall shadow-sm`}
          style={{
            left: p.left,
            animationDelay: p.delay,
            animationDuration: p.duration,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
            transform: `rotate(${p.rotation})`,
            filter: parseInt(p.size) > 10 ? 'blur(1px)' : 'none' // Partikel besar terlihat bokeh/samar di depan lensa
          }}
        />
      ))}
    </div>
  );
}