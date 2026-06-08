import Hero from './components/Hero';
import GroomBride from './components/GroomBride';
import Story from './components/Story';       // <-- Konten baru 1
import Countdown from './components/Countdown';
import EventInfo from './components/EventInfo';
import Gallery from './components/Gallery';   // <-- Konten baru 2
import Gift from './components/Gift';         // <-- Konten baru 3
import RSVP from './components/RSVP';
import BackgroundMusic from './components/BackgroundMusic';
import ScrollAnimate from './components/ScrollAnimate';
import GoldenRain from './components/GoldenRain';

function App() {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-800 font-serif selection:bg-amber-100 antialiased overflow-x-hidden">
      <BackgroundMusic />
      <GoldenRain />
      
      {/* Layer Utama Cover */}
      <Hero />
      
      {/* Urutan Konten Undangan Premium */}
      <ScrollAnimate>
        <GroomBride />
      </ScrollAnimate>

      <ScrollAnimate>
        <Story />
      </ScrollAnimate>
      
      <ScrollAnimate>
        <Countdown targetDate="2026-12-25T09:00:00" />
      </ScrollAnimate>
      
      <ScrollAnimate>
        <EventInfo />
      </ScrollAnimate>

      <ScrollAnimate>
        <Gallery />
      </ScrollAnimate>

      <ScrollAnimate>
        <Gift />
      </ScrollAnimate>
      
      <ScrollAnimate>
        <RSVP />
      </ScrollAnimate>
      
      <footer className="py-12 text-center text-xs tracking-wider uppercase bg-stone-900 text-stone-400">
        <p>© 2026 Romeo & Juliet. All Rights Reserved.</p>
        <p className="text-[10px] text-stone-600 mt-2 tracking-widest">Digital Wedding Invitation</p>
      </footer>
    </div>
  );
}

export default App;