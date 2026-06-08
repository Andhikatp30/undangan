import { useState, useEffect } from 'react';
import { MailOpen } from 'lucide-react';

export default function Hero() {
  const [isOpen, setIsOpen] = useState(false);
  const [guestName, setGuestName] = useState('Tamu Undangan Spesial');

  useEffect(() => {
    const queryParams = new URLSearchParams(window.location.search);
    const toParam = queryParams.get('to');
    if (toParam) setGuestName(toParam);
  }, []);

  const handleOpenInvitation = () => {
    setIsOpen(true);
    window.dispatchEvent(new Event('play-wedding-music'));
  };

  useEffect(() => {
    if (!isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  return (
    <>
      {/* LAPISAN COVER UTAMA */}
      <div className={`fixed inset-0 z-50 flex flex-col items-center justify-center text-center px-4 transition-all duration-1000 bg-cover bg-center ${isOpen ? '-translate-y-full opacity-0 pointer-events-none' : 'translate-y-0'}`}
        style={{ backgroundImage: "linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.65)), url('https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1920')" }}
      >
        <div className="space-y-6 max-w-lg text-white">
          <p className="tracking-[0.4em] uppercase text-xs font-sans text-amber-300 animate-pulse">The Wedding Celebration Of</p>
          <h1 className="text-5xl md:text-7xl font-extralight tracking-wide font-serif">Romeo & Juliet</h1>
          <div className="h-[1px] w-24 bg-amber-400 mx-auto my-4 relative">
            <div className="absolute inset-0 bg-amber-300 animate-ping opacity-25 rounded-full"></div>
          </div>
          <p className="text-xs md:text-sm font-sans italic opacity-80">Kepada Bapak/Ibu/Saudara/i:</p>
          <div className="bg-white/10 backdrop-blur-md border border-white/20 px-6 py-3 rounded-2xl inline-block shadow-inner min-w-[200px]">
            <span className="font-sans font-semibold text-base tracking-wide text-amber-100 block capitalize">{guestName}</span>
          </div>
          <button 
            onClick={handleOpenInvitation}
            className="mt-6 px-8 py-3.5 bg-gradient-to-r from-amber-600 to-amber-800 text-white rounded-full font-sans text-xs tracking-[0.2em] uppercase hover:from-amber-700 hover:to-amber-900 transition-all duration-300 flex items-center gap-2 mx-auto shadow-xl border border-amber-500/40 hover:scale-105 transform active:scale-95"
          >
            <MailOpen size={14} className="animate-bounce" />
            Buka Undangan
          </button>
        </div>
      </div>

      {/* HALAMAN UTAMA SETELAH DIKLIK */}
      <section className="relative h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden bg-stone-950">
        <div className="absolute inset-0 bg-cover bg-center opacity-40 scale-105 animate-subtle-zoom"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1519225495810-7512c696505a?auto=format&fit=crop&q=80&w=1920')" }}
        ></div>

        <div className="text-white space-y-6 max-w-2xl bg-black/40 p-10 md:p-16 rounded-[50px] backdrop-blur-lg border border-amber-500/20 shadow-[0_0_50px_rgba(217,119,6,0.15)] relative mx-4 animate-fade-in-up">
          <div className="absolute top-6 left-6 w-8 h-8 border-t-2 border-l-2 border-amber-400/40 rounded-tl-xl"></div>
          <div className="absolute top-6 right-6 w-8 h-8 border-t-2 border-r-2 border-amber-400/40 rounded-tr-xl"></div>
          <div className="absolute bottom-6 left-6 w-8 h-8 border-b-2 border-l-2 border-amber-400/40 rounded-bl-xl"></div>
          <div className="absolute bottom-6 right-6 w-8 h-8 border-b-2 border-r-2 border-amber-400/40 rounded-br-xl"></div>

          <div className="text-amber-400 tracking-[0.5em] text-sm animate-pulse">✦ ⚜ ✦</div>
          <p className="tracking-[0.4em] uppercase text-[11px] font-sans text-amber-300 font-semibold">Save The Date</p>
          <h2 className="text-5xl md:text-7xl font-light font-serif tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-amber-300 to-white drop-shadow-md py-2">
            Romeo & Juliet
          </h2>
          <div className="flex items-center justify-center gap-4">
            <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-amber-400"></div>
            <span className="text-amber-400 text-xs rotate-45">◆</span>
            <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-amber-400"></div>
          </div>
          <p className="italic text-sm md:text-base font-light max-w-md mx-auto leading-relaxed text-stone-300 font-serif px-2">
            "Sebab di mana hartamu berada, di situ juga hatimu berada. Kami mengundang Anda merayakan persatuan cinta abadi kami."
          </p>
          <div className="pt-4">
            <span className="tracking-[0.3em] text-xs font-sans font-bold bg-gradient-to-r from-amber-700 to-amber-900 inline-block px-10 py-3.5 rounded-full border border-amber-400/30 shadow-lg tracking-widest uppercase">
              Jumat, 25 Desember 2026
            </span>
          </div>
        </div>

        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 text-amber-300/60 text-[10px] tracking-[0.3em] uppercase flex flex-col items-center gap-2">
          <span className="animate-pulse">Scroll Down</span>
          <div className="w-[2px] h-8 bg-gradient-to-b from-amber-400 via-amber-600/50 to-transparent rounded-full animate-bounce"></div>
        </div>
      </section>
    </>
  );
}