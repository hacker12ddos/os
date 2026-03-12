import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAppStore } from '../store/useAppStore';
import { Moon, Sun, Sunrise, Sunset, Star, RotateCcw, X, ExternalLink, Book, Headphones, Heart } from 'lucide-react';
import { format } from 'date-fns';
import { clsx } from 'clsx';
import { Coordinates, CalculationMethod, PrayerTimes } from 'adhan';
import { NOOR_VAULT_DATA } from '../data/localData';

const NOOR_CONTENT = {
  ar: { title: "السيرة النبوية", subtitle: "حصن المسلم و أحاديث", font: "font-serif" },
  en: { title: "The Seerah", subtitle: "Hisnul Muslim & Hadith", font: "font-serif" },
  fr: { title: "La Sira", subtitle: "Citadelle du Musulman", font: "font-serif" }
};

export default function NoorVault() {
  const { prayers, togglePrayer, dhikrCount, incrementDhikr, resetDhikr } = useAppStore();
  const today = format(new Date(), 'yyyy-MM-dd');
  const [prayerTimes, setPrayerTimes] = useState<any>(null);
  const [lang, setLang] = useState<'ar' | 'en' | 'fr'>('ar');
  const [showLibrary, setShowLibrary] = useState(false);

  useEffect(() => {
    // Algiers Coordinates
    const coordinates = new Coordinates(36.7538, 3.0588);
    const params = CalculationMethod.MuslimWorldLeague();
    const date = new Date();
    const times = new PrayerTimes(coordinates, date, params);
    setPrayerTimes(times);
  }, []);

  const handleDhikr = () => {
    if (navigator.vibrate) {
      navigator.vibrate(50); // Haptic feedback
    }
    incrementDhikr();
  };

  const prayerList = [
    { name: 'Fajr', icon: Sunrise, color: 'text-indigo-400', bg: 'bg-indigo-50', time: prayerTimes?.fajr },
    { name: 'Dhuhr', icon: Sun, color: 'text-amber-400', bg: 'bg-amber-50', time: prayerTimes?.dhuhr },
    { name: 'Asr', icon: Sun, color: 'text-orange-400', bg: 'bg-orange-50', time: prayerTimes?.asr },
    { name: 'Maghrib', icon: Sunset, color: 'text-rose-400', bg: 'bg-rose-50', time: prayerTimes?.maghrib },
    { name: 'Isha', icon: Moon, color: 'text-slate-600', bg: 'bg-slate-100', time: prayerTimes?.isha },
  ] as const;

  const completedToday = prayers.filter(p => p.date === today && p.completed).length;
  const progress = (completedToday / 5) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8 pb-24"
    >
      {/* Library Modal */}
      <AnimatePresence>
        {showLibrary && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10"
          >
            <div className="absolute inset-0 bg-velvet-graphite/60 backdrop-blur-xl" onClick={() => setShowLibrary(false)} />
            
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="relative w-full max-w-4xl max-h-[80vh] bg-white rounded-[3rem] overflow-hidden shadow-2xl border border-white/40 flex flex-col"
            >
              <div className="p-8 border-b border-rose-quartz/10 flex justify-between items-center bg-rosewater-pearl/30">
                <div>
                  <h2 className="text-3xl font-serif italic text-velvet-graphite">Faith Library</h2>
                  <p className="text-[10px] text-velvet-graphite/40 uppercase tracking-[0.3em] font-bold mt-1">Curated Resources & Books</p>
                </div>
                <button 
                  onClick={() => setShowLibrary(false)}
                  className="w-12 h-12 bg-white text-velvet-graphite rounded-full flex items-center justify-center hover:bg-rosewater-pearl transition-all tactile-btn border border-rose-quartz/20 shadow-sm"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-8 space-y-10 custom-scroll">
                {/* Seerah Section */}
                <section>
                  <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-misty-peony mb-6 flex items-center gap-2">
                    <Book size={14} /> The Seerah
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {NOOR_VAULT_DATA.seerah.map((item: any) => (
                      <a key={item.id} href={item.source} target="_blank" rel="noopener noreferrer" className="p-5 rounded-2xl bg-rosewater-pearl/20 border border-rose-quartz/10 hover:bg-rosewater-pearl/50 transition-all group flex justify-between items-center">
                        <div>
                          <p className="text-xs font-bold text-velvet-graphite/40 uppercase tracking-widest mb-1">{item.lang}</p>
                          <h4 className="font-serif text-lg italic text-velvet-graphite">{item.title}</h4>
                        </div>
                        <ExternalLink size={16} className="text-stone-300 group-hover:text-misty-peony transition-colors" />
                      </a>
                    ))}
                  </div>
                </section>

                {/* Hisnul Muslim Section */}
                <section>
                  <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-indigo-400 mb-6 flex items-center gap-2">
                    <Heart size={14} /> Hisnul Muslim
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {NOOR_VAULT_DATA.hisnulMuslim.map((item: any) => (
                      <a key={item.id} href={item.source} target="_blank" rel="noopener noreferrer" className="p-5 rounded-2xl bg-indigo-50/30 border border-indigo-100/50 hover:bg-indigo-50/60 transition-all group flex flex-col justify-between h-32">
                        <div className="flex justify-between items-start">
                          <p className="text-[9px] font-bold text-indigo-400 uppercase tracking-widest">{item.lang}</p>
                          <ExternalLink size={14} className="text-indigo-200 group-hover:text-indigo-400 transition-colors" />
                        </div>
                        <h4 className="font-serif text-base italic text-velvet-graphite leading-tight">{item.title}</h4>
                      </a>
                    ))}
                  </div>
                </section>

                {/* Audiobooks Section */}
                <section>
                  <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-amber-500 mb-6 flex items-center gap-2">
                    <Headphones size={14} /> Audio & Lectures
                  </h3>
                  <div className="space-y-3">
                    {NOOR_VAULT_DATA.audiobooks.map((item: any) => (
                      <a key={item.id} href={item.source} target="_blank" rel="noopener noreferrer" className="p-6 rounded-2xl bg-amber-50/30 border border-amber-100/50 hover:bg-amber-50/60 transition-all group flex justify-between items-center">
                        <div className="flex items-center gap-5">
                          <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-amber-500 shadow-sm border border-amber-100">
                            <Headphones size={20} />
                          </div>
                          <div>
                            <h4 className="font-serif text-xl italic text-velvet-graphite">{item.title}</h4>
                            <p className="text-xs text-stone-400 mt-1">By {item.author}</p>
                          </div>
                        </div>
                        <ExternalLink size={18} className="text-stone-300 group-hover:text-amber-500 transition-colors" />
                      </a>
                    ))}
                  </div>
                </section>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <header className="pt-8 pb-4">
        <h1 className="text-5xl font-serif italic tracking-tighter text-velvet-graphite mb-2">
          Noor <span className="text-matcha">Vault</span>
        </h1>
        <p className="text-[10px] text-velvet-graphite/40 uppercase tracking-[0.3em] font-bold">
          Multi-Language Faith & Reflections
        </p>
      </header>

      {/* Multilingual Faith Vault */}
      <div className="p-10 rounded-[3rem] bg-white border border-rose-quartz/30 shadow-2xl shadow-pink-100/20 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-matcha/20 to-transparent" />
        <div className="flex justify-between items-center mb-10">
          <div className="flex gap-2 p-1.5 bg-rosewater-pearl rounded-full border border-rose-quartz/20">
            {['ar', 'en', 'fr'].map((l) => (
              <button
                key={l}
                onClick={() => setLang(l as any)}
                className={`px-5 py-1.5 rounded-full text-[10px] font-bold tracking-widest transition-all ${
                  lang === l ? 'bg-white text-velvet-graphite shadow-md' : 'text-stone-400'
                }`}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
          <span className="text-3xl drop-shadow-md">🌙</span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={lang}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="text-center"
          >
            <h2 className={`text-5xl mb-3 text-velvet-graphite italic tracking-tight ${NOOR_CONTENT[lang].font}`}>
              {NOOR_CONTENT[lang].title}
            </h2>
            <p className="text-stone-400 tracking-[0.4em] uppercase text-[9px] font-bold">
              {NOOR_CONTENT[lang].subtitle}
            </p>
          </motion.div>
        </AnimatePresence>

        <div className="mt-12">
          <div className="p-8 rounded-[2.5rem] bg-rosewater-pearl/50 border border-white italic text-velvet-graphite/70 text-base leading-relaxed font-serif text-center">
            "The best among you are those who have the best manners and character."
          </div>
          <button 
            onClick={() => setShowLibrary(true)}
            className="w-full mt-6 py-4 rounded-2xl border border-rose-quartz/30 bg-white text-velvet-graphite text-[10px] tracking-[0.3em] uppercase font-bold hover:bg-rosewater-pearl transition-all tactile-btn"
          >
            Open Full Library
          </button>
        </div>
      </div>

      {/* Faith Progress Flower */}
      <div className="premium-card rounded-[3rem] p-10 flex flex-col items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-matcha/5 to-transparent pointer-events-none" />
        <h2 className="font-serif text-2xl italic text-velvet-graphite mb-8 z-10">Daily Bloom</h2>
        
        <div className="relative w-56 h-56 flex items-center justify-center z-10">
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-xl">
            <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(0,0,0,0.02)" strokeWidth="1" />
            <circle 
              cx="50" cy="50" r="45" 
              fill="none" 
              stroke="#D0F0C0" 
              strokeWidth="3" 
              strokeDasharray="283" 
              strokeDashoffset={283 - (283 * progress) / 100} 
              className="transition-all duration-1000 ease-out"
              transform="rotate(-90 50 50)"
            />
            {/* Flower center */}
            <circle cx="50" cy="50" r="8" fill="#F7E7CE" className="transition-all duration-500" style={{ transform: `scale(${0.5 + (progress/200)})`, transformOrigin: 'center' }} />
            
            {/* Petals */}
            {[0, 72, 144, 216, 288].map((angle, i) => (
              <path
                key={angle}
                d="M50,40 C60,20 40,20 50,40"
                fill="#FADADD"
                transform={`rotate(${angle} 50 50)`}
                className="transition-all duration-700 ease-out origin-center"
                style={{ 
                  opacity: completedToday > i ? 1 : 0.1,
                  transform: `rotate(${angle}deg) scale(${completedToday > i ? 1.4 : 0.8}) translateY(${completedToday > i ? -12 : 0}px)`
                }}
              />
            ))}
          </svg>
          <div className="absolute inset-0 flex items-center justify-center flex-col mt-2">
            <span className="text-3xl font-serif italic text-velvet-graphite/80">{completedToday}/5</span>
          </div>
        </div>
      </div>

      {/* Prayer Tracker */}
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-[10px] font-bold uppercase tracking-[0.3em] text-velvet-graphite/40 flex items-center gap-3">
            <Star size={14} strokeWidth={2.5} /> Daily Prayers
          </h2>
          <span className="text-[9px] uppercase tracking-widest font-bold text-misty-peony bg-rose-quartz/20 px-3 py-1 rounded-full">Algiers Time</span>
        </div>
        
        <div className="grid grid-cols-5 gap-3">
          {prayerList.map(({ name, icon: Icon, color, bg, time }) => {
            const isCompleted = prayers.find(p => p.name === name && p.date === today)?.completed;
            
            return (
              <button
                key={name}
                onClick={() => togglePrayer(name as any, today)}
                className={clsx(
                  "flex flex-col items-center justify-center gap-3 p-4 rounded-[2rem] transition-all duration-500 tactile-btn border",
                  isCompleted 
                    ? "bg-matcha/10 border-matcha/20 shadow-inner" 
                    : "bg-white border-rose-quartz/20 hover:border-misty-peony/40"
                )}
              >
                <div className={clsx("p-2.5 rounded-full transition-colors", isCompleted ? "bg-white" : bg)}>
                  <Icon size={18} strokeWidth={2.5} className={color} />
                </div>
                <div className="text-center">
                  <span className="text-[9px] font-bold uppercase tracking-widest text-velvet-graphite/70 block">{name}</span>
                  <span className="text-[8px] font-bold text-velvet-graphite/30 block mt-1">
                    {time ? format(time, 'HH:mm') : '--:--'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Dhikr Counter */}
      <div className="premium-card rounded-[2.5rem] p-8 flex items-center justify-between tactile-btn">
        <div>
          <h2 className="font-serif text-2xl italic text-velvet-graphite mb-1">Dhikr Counter</h2>
          <p className="text-[9px] text-velvet-graphite/30 uppercase tracking-widest font-bold">Tap to count</p>
        </div>
        
        <div className="flex items-center gap-6">
          <button 
            onClick={resetDhikr}
            className="p-3 text-stone-300 hover:text-misty-peony transition-colors"
          >
            <RotateCcw size={20} />
          </button>
          
          <button
            onClick={handleDhikr}
            className="w-20 h-20 rounded-full bg-rosewater-pearl border-2 border-white text-misty-peony flex items-center justify-center text-2xl font-serif italic hover:bg-rose-quartz/20 active:scale-95 transition-all shadow-xl shadow-pink-100/50 tactile-btn"
          >
            {dhikrCount}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
