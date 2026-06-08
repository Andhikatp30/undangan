import { useState } from 'react';

export default function RSVP() {
  const [form, setForm] = useState({ name: '', guests: '1', attendance: 'hadir' });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`🎉 Terima kasih ${form.name}! Konfirmasi kebahagiaan Anda telah kami rekap.`);
  };

  return (
    <section className="py-28 px-4 bg-gradient-to-b from-stone-50 via-amber-50/30 to-stone-200 relative overflow-hidden">
      {/* Ornamen Bunga Abstrak Lingkaran */}
      <div className="absolute -right-16 -bottom-16 w-64 h-64 rounded-full bg-amber-200/20 blur-3xl pointer-events-none"></div>
      <div className="absolute -left-16 -top-16 w-64 h-64 rounded-full bg-amber-300/10 blur-3xl pointer-events-none"></div>

      <div className="max-w-xl mx-auto relative z-10 bg-white p-8 md:p-12 rounded-[40px] border border-amber-500/10 shadow-[0_20px_50px_rgba(217,119,6,0.1)]">
        
        <div className="text-center mb-10">
          <span className="text-amber-700 tracking-[0.3em] text-xs uppercase font-sans font-bold block mb-2">Join Our Joy</span>
          <h2 className="text-3xl font-serif text-stone-800 tracking-wide font-light">Konfirmasi Kehadiran</h2>
          <div className="w-12 h-[1px] bg-amber-500 mx-auto mt-4"></div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 font-sans text-sm">
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-stone-600">Nama Lengkap</label>
            <input 
              type="text" 
              required
              className="w-full px-5 py-3.5 bg-stone-50 border border-stone-200 rounded-2xl text-stone-800 focus:outline-none focus:border-amber-500 focus:bg-white transition-all shadow-inner"
              placeholder="Contoh: Budi Santoso"
              onChange={(e) => setForm({...form, name: e.target.value})}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-600">Jumlah Tamu</label>
              <select 
                className="w-full px-5 py-3.5 bg-stone-50 border border-stone-200 rounded-2xl text-stone-800 focus:outline-none focus:border-amber-500 focus:bg-white transition-all shadow-inner appearance-none"
                onChange={(e) => setForm({...form, guests: e.target.value})}
              >
                <option value="1">1 Orang</option>
                <option value="2">2 Orang</option>
                <option value="3">3 Orang</option>
                <option value="4">4 Orang</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-600">Konfirmasi</label>
              <select 
                className="w-full px-5 py-3.5 bg-stone-50 border border-stone-200 rounded-2xl text-stone-800 focus:outline-none focus:border-amber-500 focus:bg-white transition-all shadow-inner appearance-none"
                onChange={(e) => setForm({...form, attendance: e.target.value})}
              >
                <option value="hadir">👍 Saya Hadir</option>
                <option value="tidak_hadir">🙏 Berhalangan</option>
              </select>
            </div>
          </div>

          <button 
            type="submit"
            className="w-full py-4 mt-4 bg-gradient-to-r from-amber-600 to-amber-800 hover:from-amber-700 hover:to-amber-900 text-white rounded-full font-bold tracking-[0.2em] uppercase text-xs transition-all duration-300 shadow-xl border border-amber-500/20 transform hover:scale-[1.02] active:scale-95"
          >
            Kirim Konfirmasi Kehadiran
          </button>
        </form>
      </div>
    </section>
  );
}