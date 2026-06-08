export default function GroomBride() {
  const brideGroomData = [
    {
      role: "Mempelai Pria",
      name: "Romeo Montague, S.T.",
      parents: "Putra pertama dari Bapak Montague & Ibu Montague",
      instagram: "@romeo.montague",
      image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=600",
    },
    {
      role: "Mempelai Wanita",
      name: "Juliet Capulet, S.E.",
      parents: "Putri bungsu dari Bapak Capulet & Ibu Capulet",
      instagram: "@juliet.capulet",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=600",
    }
  ];

  return (
    <section className="py-28 px-4 bg-gradient-to-b from-stone-950 via-stone-900 to-stone-950 text-white relative overflow-hidden">
      {/* Pola Dekoratif Latar Belakang */}
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#d97706_1px,transparent_1px)] [background-size:16px_16px]"></div>
      
      <div className="max-w-4xl mx-auto relative z-10 text-center">
        <div className="max-w-2xl mx-auto mb-20 space-y-4 px-4">
          <span className="text-amber-400 tracking-[0.4em] uppercase text-xs font-sans block animate-pulse">The Wedding of</span>
          <h2 className="text-2xl font-serif italic text-amber-100/90 leading-relaxed">Assalamu’alaikum Wr. Wb.</h2>
          <p className="font-sans text-stone-300 text-sm leading-relaxed max-w-md mx-auto">
            Dengan memohon rahmat dan rida Tuhan, kami dengan penuh kebahagiaan mengundang Anda ke perayaan pernikahan kami:
          </p>
          <div className="text-amber-400 text-lg pt-2">✦ ⚜ ✦</div>
        </div>

        <div className="grid md:grid-cols-2 gap-16 md:gap-12 justify-center">
          {brideGroomData.map((couple, index) => (
            <div key={index} className="flex flex-col items-center group bg-black/20 p-8 rounded-[40px] border border-amber-500/10 hover:border-amber-400/40 hover:shadow-[0_0_30px_rgba(217,119,6,0.15)] transition-all duration-500 transform hover:-translate-y-2">
              
              {/* Bingkai Foto Bersinar */}
              <div className="relative w-64 h-80 rounded-[40px] overflow-hidden p-3 bg-gradient-to-tr from-amber-600 via-amber-300 to-amber-700 shadow-xl mb-6">
                <div className="w-full h-full rounded-[30px] overflow-hidden relative">
                  <img 
                    src={couple.image} 
                    alt={couple.name}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
              </div>

              <span className="text-[11px] uppercase tracking-[0.3em] font-sans font-bold text-amber-400 mb-2 block">
                {couple.role}
              </span>
              <h3 className="text-3xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-white via-amber-200 to-white mb-2 tracking-wide font-medium">
                {couple.name}
              </h3>
              <p className="text-xs font-sans text-stone-400 max-w-xs leading-relaxed">
                {couple.parents}
              </p>
              
              <a 
                href="#" 
                className="mt-4 px-4 py-1.5 bg-amber-500/10 hover:bg-amber-500 text-amber-400 hover:text-stone-950 rounded-full text-xs font-sans tracking-widest transition-all duration-300 border border-amber-500/20 flex items-center gap-1.5"
              >
                <span>📷</span> {couple.instagram}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}