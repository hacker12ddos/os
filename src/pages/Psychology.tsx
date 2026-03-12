import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAppStore } from '../store/useAppStore';
import { format } from 'date-fns';
import { EMOTIONAL_INTEL_LIBRARY } from '../data/localData';
import { X, Clock, BookOpen, ChevronRight, Heart, Brain } from 'lucide-react';

const MOODS = [
  { id: 'Great', emoji: '✨' },
  { id: 'Good', emoji: '🌸' },
  { id: 'Okay', emoji: '☁️' },
  { id: 'Bad', emoji: '🌧️' },
  { id: 'Awful', emoji: '🌪️' },
] as const;

export default function Psychology() {
  const { moods, addMood } = useAppStore();
  const [selectedMood, setSelectedMood] = useState<typeof MOODS[number]['id'] | null>(null);
  const [note, setNote] = useState('');
  const [selectedArticle, setSelectedArticle] = useState<any>(null);
  const today = format(new Date(), 'yyyy-MM-dd');

  const todayMood = moods.find(m => m.date === today);

  const handleSaveMood = () => {
    if (!selectedMood) return;
    const moodObj = MOODS.find(m => m.id === selectedMood);
    addMood({ mood: selectedMood, note, date: today, emoji: moodObj?.emoji });
    setSelectedMood(null);
    setNote('');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8 pb-24"
    >
      {/* Article Modal */}
      <AnimatePresence>
        {selectedArticle && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10"
          >
            <div className="absolute inset-0 bg-velvet-graphite/60 backdrop-blur-xl" onClick={() => setSelectedArticle(null)} />
            
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="relative w-full max-w-3xl max-h-[85vh] bg-white rounded-[3rem] overflow-hidden shadow-2xl border border-white/40 flex flex-col"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={`https://picsum.photos/seed/${selectedArticle.id}/1200/800`} 
                  alt={selectedArticle.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white via-white/20 to-transparent" />
                <button 
                  onClick={() => setSelectedArticle(null)}
                  className="absolute top-6 right-6 w-12 h-12 bg-white/80 backdrop-blur-md text-velvet-graphite rounded-full flex items-center justify-center hover:bg-white transition-all shadow-lg"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-10 pt-0 custom-scroll">
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-3 py-1 rounded-full bg-rosewater-pearl text-[9px] font-bold text-misty-peony uppercase tracking-widest">
                    {selectedArticle.category}
                  </span>
                  <span className="flex items-center gap-1 text-[9px] font-bold text-stone-400 uppercase tracking-widest">
                    <Clock size={10} /> {selectedArticle.readTime}
                  </span>
                </div>
                <h2 className="text-4xl font-serif italic text-velvet-graphite mb-6 leading-tight">
                  {selectedArticle.title}
                </h2>
                <div className="prose prose-stone max-w-none">
                  <p className="text-lg text-velvet-graphite/80 font-serif leading-relaxed italic mb-8 border-l-4 border-rose-quartz/30 pl-6">
                    {selectedArticle.excerpt}
                  </p>
                  <div className="space-y-6 text-stone-600 leading-relaxed">
                    <p>
                      Emotional intelligence is the cornerstone of personal growth and meaningful relationships. 
                      In this exploration of {selectedArticle.title.toLowerCase()}, we delve into the nuances of human connection 
                      and the internal landscapes that shape our daily experiences.
                    </p>
                    <p>
                      Understanding our emotions isn't about control, but about curiosity. When we approach our feelings with 
                      the same elegance we apply to our external world, we create a space for true transformation.
                    </p>
                    <div className="p-8 rounded-3xl bg-rosewater-pearl/30 border border-rose-quartz/10 my-10">
                      <h4 className="text-velvet-graphite font-serif italic text-xl mb-4">Key Takeaway</h4>
                      <p className="text-sm italic">
                        "The most sophisticated thing you can do is be honest with yourself about how you feel, 
                        without judgment or haste."
                      </p>
                    </div>
                    <p>
                      As you reflect on these principles, consider how they might manifest in your own life. 
                      Small shifts in perspective often lead to the most profound changes in our overall well-being.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="p-10 rounded-[3rem] bg-white border border-rose-quartz/30 shadow-2xl shadow-pink-100/20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-misty-peony/5 rounded-full -mr-16 -mt-16 blur-3xl" />
        <h2 className="text-5xl font-serif italic text-velvet-graphite mb-2 tracking-tighter">Mind <span className="text-misty-peony">Space</span></h2>
        <p className="text-stone-400 tracking-[0.4em] uppercase text-[9px] font-bold mb-10">Emotional Intelligence</p>
 
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Mood Tracker */}
          <div className="p-8 rounded-[2.5rem] bg-rosewater-pearl/30 border border-white flex flex-col justify-between shadow-inner">
            <div>
              <h3 className="text-[10px] font-bold uppercase tracking-widest text-velvet-graphite/40 mb-6 flex items-center gap-2">
                <Heart size={14} className="text-misty-peony" /> Current Aura
              </h3>
              
              {todayMood ? (
                <div className="text-center py-6">
                  <motion.div 
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    className="text-6xl mb-4 drop-shadow-xl"
                  >
                    {MOODS.find(m => m.id === todayMood.mood)?.emoji}
                  </motion.div>
                  <h3 className="font-serif text-2xl italic text-velvet-graphite mb-2">You felt {todayMood.mood}</h3>
                  {todayMood.note && (
                    <p className="text-base text-velvet-graphite/60 italic mt-4 font-serif leading-relaxed">"{todayMood.note}"</p>
                  )}
                </div>
              ) : (
                <div className="space-y-8">
                  <div className="flex justify-between px-4">
                    {MOODS.map((m) => (
                      <motion.button 
                        key={m.id}
                        whileHover={{ scale: 1.3, rotate: [0, -5, 5, 0] }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setSelectedMood(m.id)}
                        className={`text-4xl transition-all duration-500 ${selectedMood === m.id ? 'grayscale-0 scale-125 drop-shadow-lg' : 'grayscale hover:grayscale-0 opacity-40 hover:opacity-100'}`}
                      >
                        {m.emoji}
                      </motion.button>
                    ))}
                  </div>
                  
                  {selectedMood && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-6"
                    >
                      <textarea
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        placeholder="What's making you feel this way? (Optional)"
                        rows={3}
                        className="w-full bg-white/80 border border-rose-quartz/30 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-misty-peony/20 placeholder:text-stone-300 resize-none font-sans shadow-sm"
                      />
                      <button 
                        onClick={handleSaveMood}
                        className="w-full bg-velvet-graphite text-white py-4 rounded-2xl text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-stone-800 transition-all shadow-xl shadow-stone-200 tactile-btn"
                      >
                        Save Check-in
                      </button>
                    </motion.div>
                  )}
                </div>
              )}
            </div>
          </div>
 
          {/* Micro-Articles */}
          <div className="p-8 rounded-[2.5rem] bg-white border border-rose-quartz/20">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-velvet-graphite/40 mb-6 flex items-center gap-2">
              <Brain size={14} className="text-emerald-500" /> Daily Read
            </h3>
            <div className="space-y-4 max-h-[350px] overflow-y-auto pr-3 custom-scroll">
              {EMOTIONAL_INTEL_LIBRARY.map((article, i) => (
                <div 
                  key={i} 
                  onClick={() => setSelectedArticle(article)}
                  className="p-6 rounded-2xl bg-rosewater-pearl/20 hover:bg-rosewater-pearl/50 transition-all duration-500 cursor-pointer border border-rose-quartz/10 group"
                >
                  <h4 className="font-serif text-xl italic text-velvet-graphite group-hover:text-misty-peony transition-colors">{article.title}</h4>
                  <p className="text-sm text-velvet-graphite/50 mt-3 line-clamp-2 leading-relaxed">{article.excerpt}</p>
                  <div className="flex items-center justify-between mt-4">
                    <p className="text-[9px] text-stone-400 uppercase tracking-widest font-bold flex items-center gap-1">
                      <Clock size={10} /> {article.readTime}
                    </p>
                    <span className="text-xs opacity-0 group-hover:opacity-100 transition-opacity text-misty-peony">→</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
