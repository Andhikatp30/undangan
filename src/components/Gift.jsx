import { useState } from 'react';
import { Copy, Check } from 'lucide-react';

export default function Gift() {
  const [copiedIndex, setCopiedIndex] = useState(null);
  
  const accounts = [
    { bank: "Bank BCA", number: "1234567890", holder: "Romeo Montague" },
    { bank: "Bank Mandiri", number: "9876543210", holder: "Juliet Capulet" }
  ];

  const handleCopy = (text, index) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <section className="py-28 px-4 bg-stone-50/40 text-center relative overflow-hidden">
      <div className="max-w-3xl mx-auto relative z-10">
        
        <div className="text-center mb-16">
          <p className="text-amber-700 tracking-[0.3em] text-[10px] uppercase font-sans mb-2 block">Share Love</p>
          <h2 className="text-3xl font-light font-serif text-stone-800 tracking-wide">Kado Digital</h2>
          <div className="w-8 h-[1px] bg-amber-500 mx-auto mt-4 mb-4"></div>
          <p className="text-xs md:text-sm italic text-stone-500 font-sans max-w-md mx-auto leading-relaxed">
            Doa restu Anda adalah karunia terindah. Namun jika ingin memberikan tanda kasih, Anda dapat menyalurkannya melalui rekening di bawah ini:
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-xl mx-auto">
          {accounts.map((acc, index) => (
            <div key={index} className="bg-white px-6 py-8 rounded-[24px] border border-stone-200/40 shadow-sm flex flex-col justify-between items-center transition-all duration-300 hover:shadow-lg">
              
              <div className="text-xs font-bold font-sans tracking-widest text-amber-800 bg-amber-50 px-4 py-1.5 rounded-full border border-amber-600/10 uppercase mb-4">
                {acc.bank}
              </div>
              
              <div className="text-center space-y-1.5">
                <span className="block text-xl font-mono tracking-widest font-semibold text-stone-800 selection:bg-amber-100">
                  {acc.number}
                </span>
                <span className="block text-[10px] uppercase tracking-widest text-stone-400 font-sans">
                  Atas Nama: <strong className="text-stone-600 font-medium">{acc.holder}</strong>
                </span>
              </div>

              <button
                onClick={() => handleCopy(acc.number, index)}
                className={`mt-6 flex items-center gap-2 text-[11px] font-sans tracking-wider px-5 py-2.5 rounded-full border transition-all duration-300 ${
                  copiedIndex === index 
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200 shadow-inner' 
                    : 'bg-stone-900 text-white hover:bg-amber-800 border-transparent shadow-sm'
                }`}
              >
                {copiedIndex === index ? (
                  <>
                    <Check size={12} /> Nomor Tersalin
                  </>
                ) : (
                  <>
                    <Copy size={12} /> Salin Nomor Rekening
                  </>
                )}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}