export default function Story() {
  const timelines = [
    { year: "2022", title: "Pertama Bertemu", desc: "Takdir mempertemukan kami di sebuah kedai kopi kecil di sudut kota. Percakapan singkat yang mengubah segalanya." },
    { year: "2024", title: "Menjalin Komitmen", desc: "Setelah dua tahun bertumbuh bersama, kami memutuskan untuk melangkah ke ikatan yang lebih serius." },
    { year: "2026", title: "Lamaran (Khithbah)", desc: "Di hadapan kedua keluarga besar, kami mengikat janji suci untuk mempersiapkan hari pernikahan kami." }
  ];

  return (
    <section className="py-24 px-4 bg-stone-50 relative overflow-hidden">
      <div className="max-w-3xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <p className="text-amber-700 tracking-widest text-xs uppercase font-sans mb-2">Our Journey</p>
          <h2 className="text-3xl md:text-4xl font-light font-serif text-stone-800">Kisah Cinta Kami</h2>
          <div className="h-[1px] w-16 bg-amber-500 mx-auto mt-4"></div>
        </div>

        <div className="relative border-l border-amber-600/30 mx-auto max-w-xl pl-6 space-y-12">
          {timelines.map((item, index) => (
            <div key={index} className="relative group pl-4">
              {/* Titik Emas Melayang */}
              <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-amber-700 border-4 border-stone-50 transition-transform duration-500 group-hover:scale-125 shadow-md"></div>
              
              <span className="text-sm font-sans font-bold text-amber-700 tracking-wider bg-amber-100/60 px-2 py-0.5 rounded">{item.year}</span>
              <h3 className="text-xl font-serif text-stone-800 mt-2 font-light">{item.title}</h3>
              <p className="text-sm font-sans text-stone-500 mt-1 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}