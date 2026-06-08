import { useState, useEffect } from 'react';

export default function Countdown({ targetDate = "2026-12-25T09:00:00" }) {
  const [timeLeft, setTimeLeft] = useState({ hari: 0, jam: 0, menit: 0, detik: 0 });

  useEffect(() => {
    const calculateTime = () => {
      const difference = +new Date(targetDate) - +new Date();
      if (difference > 0) {
        setTimeLeft({
          hari: Math.floor(difference / (1000 * 60 * 60 * 24)),
          jam: Math.floor((difference / (1000 * 60 * 60)) % 24),
          menit: Math.floor((difference / 1000 / 60) % 60),
          detik: Math.floor((difference / 1000) % 60),
        });
      }
    };

    const timer = setInterval(calculateTime, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  const timeBoxes = [
    { label: "Hari", value: timeLeft.hari },
    { label: "Jam", value: timeLeft.jam },
    { label: "Menit", value: timeLeft.menit },
    { label: "Detik", value: timeLeft.detik },
  ];

  return (
    <section className="py-24 px-4 bg-gradient-to-b from-stone-900 to-stone-950 relative overflow-hidden text-center">
      {/* Efek Aura Cahaya di Belakang */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl animate-pulse-glow pointer-events-none"></div>

      <div className="max-w-3xl mx-auto relative z-10">
        <p className="text-amber-400 tracking-[0.4em] text-xs uppercase font-sans mb-3 block animate-pulse">
          Counting Down to Forever
        </p>
        <h2 className="text-3xl md:text-4xl font-serif text-amber-100 font-light tracking-wide mb-12">
          Menuju Hari Bahagia
        </h2>

        {/* GRID WAKTU YANG MERIAH */}
        <div className="grid grid-cols-4 gap-3 md:gap-6 max-w-2xl mx-auto">
          {timeBoxes.map((box, index) => (
            <div 
              key={index} 
              className="bg-black/40 backdrop-blur-md border border-amber-500/20 p-4 md:p-6 rounded-3xl shadow-[0_10px_25px_rgba(0,0,0,0.4)] hover:border-amber-400/50 transition-all duration-300 group transform hover:-translate-y-1"
            >
              <span className="block text-3xl md:text-5xl font-mono font-bold text-transparent bg-clip-text bg-gradient-to-b from-amber-200 to-yellow-500 tracking-tight group-hover:scale-105 transition-transform">
                {String(box.value).padStart(2, '0')}
              </span>
              <span className="block text-[10px] md:text-xs uppercase tracking-[0.2em] text-stone-400 font-sans mt-2 font-medium">
                {box.label}
              </span>
            </div>
          ))}
        </div>

        {/* Ornamen Garis Kerajaan Bawah */}
        <div className="flex items-center justify-center gap-3 mt-12 opacity-60">
          <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-amber-500"></div>
          <span className="text-amber-400 text-xs">✦</span>
          <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-amber-500"></div>
        </div>
      </div>
    </section>
  );
}