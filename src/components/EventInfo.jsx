import { Calendar, MapPin, Clock } from 'lucide-react';

export default function EventInfo() {
  const events = [
    {
      title: "Akad Nikah / Pemberkatan",
      time: "09:00 - 10:30 WIB",
      date: "Jumat, 25 Desember 2026",
      place: "Gedung Pernikahan Agung",
      address: "Jl. Cinta Abadi No. 123, Jakarta",
      mapUrl: "https://maps.google.com"
    },
    {
      title: "Resepsi Pernikahan",
      time: "11:00 - 14:00 WIB",
      date: "Jumat, 25 Desember 2026",
      place: "Grand Ballroom Hall",
      address: "Jl. Cinta Abadi No. 123, Jakarta",
      mapUrl: "https://maps.google.com"
    }
  ];

  return (
    <section className="py-28 px-4 bg-gradient-to-b from-stone-950 via-stone-900 to-stone-50 text-stone-800 relative overflow-hidden">
      <div className="max-w-5xl mx-auto relative z-10">
        
        <div className="text-center mb-20">
          <p className="text-amber-500 tracking-[0.4em] text-xs uppercase font-sans mb-2 block font-semibold">The Celebration</p>
          <h2 className="text-4xl font-light font-serif text-white tracking-wide">Waktu & Tempat Acara</h2>
          <div className="h-[2px] w-16 bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto mt-4"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 max-w-4xl mx-auto">
          {events.map((event, index) => (
            <div key={index} className="bg-stone-900/60 text-white p-10 rounded-[40px] border border-amber-500/10 shadow-[0_10px_30px_rgba(0,0,0,0.3)] hover:shadow-[0_20px_40px_rgba(217,119,6,0.1)] hover:border-amber-400/40 hover:bg-stone-900 transition-all duration-500 flex flex-col items-center text-center relative group">
              
              {/* Ornamen Kilau Pojok */}
              <span className="absolute top-6 left-6 text-amber-500/30 group-hover:text-amber-400 text-xs transition-colors">✦</span>
              <span className="absolute top-6 right-6 text-amber-500/30 group-hover:text-amber-400 text-xs transition-colors">✦</span>
              
              <h3 className="text-2xl font-serif text-amber-300 mb-8 tracking-wide border-b border-amber-500/10 pb-4 w-full">
                {event.title}
              </h3>
              
              <div className="space-y-6 font-sans text-sm text-stone-300 flex-1 w-full">
                <div className="flex flex-col items-center transform group-hover:scale-105 transition-transform duration-300">
                  <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center border border-amber-500/20 mb-2">
                    <Calendar size={18} className="text-amber-400" />
                  </div>
                  <span className="font-bold text-white tracking-wide text-base">{event.date}</span>
                </div>
                
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center border border-amber-500/20 mb-2">
                    <Clock size={18} className="text-amber-400" />
                  </div>
                  <span className="text-stone-200 font-medium">{event.time}</span>
                </div>
                
                <div className="flex flex-col items-center pt-2">
                  <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center border border-amber-500/20 mb-3">
                    <MapPin size={18} className="text-amber-400" />
                  </div>
                  <span className="font-serif text-xl text-amber-100 mb-1 font-medium">{event.place}</span>
                  <span className="text-xs text-stone-400 max-w-xs leading-relaxed">{event.address}</span>
                </div>
              </div>

              <a 
                href={event.mapUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="mt-10 px-8 py-3.5 bg-gradient-to-r from-amber-600 to-amber-800 text-white rounded-full text-xs tracking-[0.2em] uppercase font-sans font-bold hover:from-amber-500 hover:to-amber-700 transition-all duration-300 shadow-lg border border-amber-500/30 transform hover:scale-105"
              >
                Petunjuk Maps Lokasi
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}