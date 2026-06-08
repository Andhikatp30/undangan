export default function Gallery() {
  const images = [
    "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&q=80&w=600",
  ];

  return (
    <section className="py-24 px-4 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-amber-700 tracking-widest text-xs uppercase font-sans mb-2">Our Moments</p>
          <h2 className="text-3xl md:text-4xl font-light font-serif text-stone-800">Galeri Foto Bahagia</h2>
          <div className="h-[1px] w-16 bg-amber-500 mx-auto mt-4"></div>
        </div>

        {/* Masonry Grid Layout */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {images.map((src, index) => (
            <div key={index} className="overflow-hidden rounded-xl shadow-md border border-stone-100 group aspect-[3/4]">
              <img 
                src={src} 
                alt={`Wedding Gallery ${index}`} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 filter brightness-95 group-hover:brightness-100"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}