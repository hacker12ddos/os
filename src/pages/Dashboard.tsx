import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ALGERIAN_SHOPS, ENTERTAINMENT_MOVIES } from '../data/localData';
import { useAppStore } from '../store/useAppStore';
import { CheckCircle2, Circle, Plus, ShoppingBag, Book, Home as HomeIcon, Sparkles, Heart, Activity, PlayCircle, Instagram } from 'lucide-react';
import { format } from 'date-fns';
import { clsx } from 'clsx';
import { AnalysisEngine } from '../utils/AnalysisEngine';

// Premium Bento Card Component
const BentoCard = ({ title, children, className = "", onClick }: any) => (
  <motion.div 
    whileHover={{ scale: 1.01, y: -2 }}
    whileTap={{ scale: 0.98 }}
    onClick={onClick}
    className={`relative overflow-hidden rounded-[3rem] border border-rose-quartz/30 bg-white/40 backdrop-blur-3xl p-8 shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-all duration-500 premium-card ${className}`}
  >
    <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-misty-peony/30 to-transparent opacity-50" />
    <h3 className="font-serif text-3xl italic text-velvet-graphite mb-6 tracking-tight">{title}</h3>
    {children}
  </motion.div>
);

export default function Dashboard() {
  const { tasks, addTask, toggleTask, habits, addHabit, toggleHabit, moods } = useAppStore();
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [taskCategory, setTaskCategory] = useState<'Uni' | 'Boutique' | 'Home'>('Uni');
  const [assignee, setAssignee] = useState<'Maria' | 'Serine'>('Maria');
  const [isAddingTask, setIsAddingTask] = useState(false);

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    addTask({ title: newTaskTitle, category: taskCategory, completed: false, assignee });
    setNewTaskTitle('');
    setIsAddingTask(false);
  };

  const categories = [
    { id: 'Uni', icon: Book, color: 'text-indigo-400', bg: 'bg-indigo-50/50' },
    { id: 'Boutique', icon: ShoppingBag, color: 'text-misty-peony', bg: 'bg-misty-peony/10' },
    { id: 'Home', icon: HomeIcon, color: 'text-matcha', bg: 'bg-matcha/10' },
  ] as const;

  const habitPercentage = AnalysisEngine.getHabitCompletionPercentage();

  // Mood Aura Logic
  const latestMood = moods.length > 0 ? moods[moods.length - 1] : null;
  const moodColors = {
    'Great': 'from-matcha/30 to-matcha/5',
    'Good': 'from-dusty-rose-gold/30 to-dusty-rose-gold/5',
    'Okay': 'from-slate-200/30 to-slate-200/5',
    'Low': 'from-indigo-200/30 to-indigo-200/5',
    'Stressed': 'from-misty-peony/30 to-misty-peony/5'
  };
  const auraColor = latestMood ? moodColors[latestMood.mood as keyof typeof moodColors] : 'from-rose-quartz/30 to-rose-quartz/5';

  return (
    <div className="min-h-screen bg-rosewater-pearl p-6 lg:p-0 text-velvet-graphite font-sans">
      {/* Header Section */}
      <header className="mb-12 flex justify-between items-end">
        <div>
          <h1 className="text-6xl font-serif italic text-velvet-graphite tracking-tighter mb-2">Sœur <span className="text-misty-peony">OS</span></h1>
          <p className="text-velvet-graphite/40 uppercase tracking-[0.4em] text-[10px] font-bold">Serine & Maria • Private Suite</p>
        </div>
        <div className="hidden sm:block">
          <span className="px-6 py-3 rounded-full border border-rose-quartz/50 bg-white shadow-sm text-[10px] font-bold text-velvet-graphite uppercase tracking-widest flex items-center gap-3 tactile-btn">
            <span className="text-xl">{latestMood?.emoji || '✨'}</span> {latestMood?.mood || 'Productive Queen'}
          </span>
        </div>
      </header>

      {/* Luxury Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Mood Aura */}
        <BentoCard title="Mood Aura" className="col-span-1 group">
          <div className={clsx("absolute inset-0 bg-gradient-to-br opacity-40 group-hover:opacity-60 transition-opacity duration-1000", auraColor)} />
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10 mix-blend-overlay" />
          <div className="relative z-10 flex flex-col items-center justify-center h-full py-6">
            <motion.span 
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="text-7xl drop-shadow-xl mb-6"
            >
              {latestMood?.emoji || '✨'}
            </motion.span>
            <span className="text-xl font-serif italic text-velvet-graphite/80 tracking-tight">{latestMood?.mood || 'Neutral'}</span>
          </div>
          <div className="absolute bottom-8 right-8 z-10">
            <Heart size={20} strokeWidth={1.5} className="text-velvet-graphite/10 group-hover:text-misty-peony transition-colors duration-700" />
          </div>
        </BentoCard>

        {/* Habit Consistency */}
        <BentoCard title="Consistency" className="col-span-1 group">
          <div className="relative z-10 flex flex-col items-center justify-center h-full py-6">
            <div className="flex items-end gap-1 mb-2">
              <span className="text-7xl font-serif italic text-velvet-graphite tracking-tighter">{habitPercentage}</span>
              <span className="text-2xl font-serif italic text-misty-peony mb-3">%</span>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-velvet-graphite/30">Daily Rituals</span>
          </div>
          <div className="absolute bottom-8 right-8 z-10">
            <Activity size={20} strokeWidth={1.5} className="text-velvet-graphite/10 group-hover:text-matcha transition-colors duration-700" />
          </div>
        </BentoCard>

        {/* Habits Widget */}
        <BentoCard title="Daily Rituals" className="md:col-span-3">
          <div className="absolute top-8 right-8">
            <button 
              onClick={() => addHabit({ title: 'Skincare', icon: '✨', frequency: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] })}
              className="text-[10px] font-bold uppercase tracking-widest text-misty-peony hover:text-misty-peony/80 transition-all tactile-btn px-6 py-2.5 rounded-full bg-white border border-rose-quartz/30 shadow-sm"
            >
              + New Ritual
            </button>
          </div>
          <div className="flex gap-6 overflow-x-auto pb-6 pt-2 snap-x no-scrollbar">
            {habits.length === 0 ? (
              <p className="text-sm text-velvet-graphite/40 italic font-serif">No rituals yet. Add one to start your streak!</p>
            ) : (
              habits.map(habit => {
                const isCompleted = habit.completedDates?.includes(format(new Date(), 'yyyy-MM-dd'));
                return (
                <button
                  key={habit.id}
                  onClick={() => toggleHabit(habit.id, format(new Date(), 'yyyy-MM-dd'))}
                  className={clsx(
                    "snap-start shrink-0 flex flex-col items-center gap-4 p-6 rounded-[2.5rem] border min-w-[110px] transition-all duration-500 tactile-btn shadow-sm",
                    isCompleted ? "bg-misty-peony/10 border-misty-peony/20 scale-[0.98]" : "bg-white border-rose-quartz/20 hover:border-misty-peony/40 hover:-translate-y-1.5"
                  )}
                >
                  <span className="text-4xl drop-shadow-sm">{habit.icon}</span>
                  <span className="text-xs font-bold tracking-widest uppercase text-velvet-graphite/70 truncate w-full text-center">{habit.title}</span>
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-dusty-rose-gold bg-rose-quartz/20 px-3 py-1 rounded-full">
                    🔥 {habit.streak}
                  </div>
                </button>
              )})
            )}
          </div>
        </BentoCard>

        {/* Shared Lists Widget */}
        <BentoCard title="Sister Tasks" className="md:col-span-2">
          <div className="absolute top-8 right-8">
            <button 
              onClick={() => setIsAddingTask(!isAddingTask)}
              className="w-10 h-10 bg-velvet-graphite text-white rounded-full flex items-center justify-center hover:bg-velvet-graphite/80 transition-all tactile-btn shadow-lg"
            >
              <Plus size={20} />
            </button>
          </div>
          
          {isAddingTask && (
            <form onSubmit={handleAddTask} className="flex flex-col gap-4 mb-8 bg-white border border-rose-quartz/30 p-6 rounded-[2.5rem] shadow-xl shadow-pink-100/20">
              <input
                type="text"
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                placeholder="What needs to be done?"
                className="w-full bg-rosewater-pearl/50 border border-rose-quartz/20 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-rose-quartz/50 placeholder:text-velvet-graphite/20 font-medium"
                autoFocus
              />
              <div className="flex justify-between items-center">
                <select
                  value={taskCategory}
                  onChange={(e) => setTaskCategory(e.target.value as any)}
                  className="bg-white border border-rose-quartz/20 rounded-xl px-4 py-2 text-[10px] font-bold uppercase tracking-widest focus:outline-none focus:ring-2 focus:ring-rose-quartz/50"
                >
                  {categories.map(c => <option key={c.id} value={c.id}>{c.id}</option>)}
                </select>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setAssignee('Maria')}
                    className={clsx("text-[9px] font-bold uppercase tracking-[0.2em] px-4 py-2 rounded-xl transition-all tactile-btn", assignee === 'Maria' ? "bg-misty-peony text-white shadow-md" : "bg-rosewater-pearl text-velvet-graphite/40")}
                  >
                    @Maria
                  </button>
                  <button
                    type="button"
                    onClick={() => setAssignee('Serine')}
                    className={clsx("text-[9px] font-bold uppercase tracking-[0.2em] px-4 py-2 rounded-xl transition-all tactile-btn", assignee === 'Serine' ? "bg-dusty-rose-gold text-white shadow-md" : "bg-rosewater-pearl text-velvet-graphite/40")}
                  >
                    @Serine
                  </button>
                </div>
                <button type="submit" className="bg-velvet-graphite text-white px-6 py-2.5 rounded-xl hover:bg-velvet-graphite/80 transition-all text-[10px] font-bold uppercase tracking-widest tactile-btn shadow-md">
                  Add
                </button>
              </div>
            </form>
          )}

          <div className="space-y-8 max-h-[400px] overflow-y-auto pr-2 no-scrollbar">
            {categories.map(({ id, icon: Icon, color, bg }) => {
              const categoryTasks = tasks.filter(t => t.category === id);
              if (categoryTasks.length === 0) return null;

              return (
                <div key={id} className="space-y-4">
                  <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] flex items-center gap-3 text-velvet-graphite/30">
                    <div className={clsx('p-2 rounded-xl', bg, color)}>
                      <Icon size={14} strokeWidth={2.5} />
                    </div>
                    {id}
                  </h3>
                  <div className="space-y-3">
                    {categoryTasks.map(task => (
                      <div 
                        key={task.id}
                        onClick={() => toggleTask(task.id)}
                        className={clsx(
                          "flex items-center justify-between p-5 rounded-[2rem] transition-all duration-500 cursor-pointer tactile-btn border",
                          task.completed ? "bg-white/40 border-rose-quartz/10 opacity-50" : "bg-white border-rose-quartz/30 hover:border-misty-peony/40 shadow-sm hover:shadow-lg"
                        )}
                      >
                        <div className="flex items-center gap-5">
                          {task.completed ? (
                            <CheckCircle2 size={22} strokeWidth={1.5} className="text-matcha shrink-0" />
                          ) : (
                            <Circle size={22} strokeWidth={1.5} className="text-velvet-graphite/10 shrink-0" />
                          )}
                          <div className="flex flex-col">
                            <span className={clsx("text-sm font-medium transition-colors", task.completed ? "line-through text-velvet-graphite/30" : "text-velvet-graphite/80")}>
                              {task.title}
                            </span>
                            {task.assignee && (
                              <span className={clsx("text-[8px] font-bold uppercase tracking-[0.2em] w-fit px-3 py-1 rounded-full mt-2", task.assignee === 'Maria' ? "bg-misty-peony/10 text-misty-peony" : "bg-dusty-rose-gold/10 text-dusty-rose-gold")}>
                                @{task.assignee}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </BentoCard>

        {/* ALGERIAN DIRECTORY */}
        <BentoCard title="The Directory" className="md:row-span-2">
          <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 no-scrollbar">
            {ALGERIAN_SHOPS.slice(0, 10).map((shop) => (
              <div 
                key={shop.id} 
                onClick={() => window.open(`https://instagram.com/${shop.handle.replace('@', '')}`, '_blank')}
                className="p-5 bg-white border border-rose-quartz/20 rounded-[2rem] flex justify-between items-center cursor-pointer hover:border-misty-peony/40 hover:-translate-y-1 transition-all duration-500 tactile-btn shadow-sm"
              >
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-velvet-graphite/80 tracking-tight">{shop.name}</span>
                  <span className="text-[9px] text-velvet-graphite/30 uppercase tracking-widest font-bold mt-1">{shop.category}</span>
                </div>
                <div className="w-8 h-8 rounded-full bg-rosewater-pearl flex items-center justify-center text-misty-peony">
                  <Instagram size={14} />
                </div>
              </div>
            ))}
            <button 
              onClick={() => window.location.href = '/inspo'}
              className="w-full py-4 text-[10px] font-bold uppercase tracking-[0.3em] text-misty-peony/60 hover:text-misty-peony transition-colors"
            >
              View Full Directory
            </button>
          </div>
        </BentoCard>

        {/* NOOR VAULT - Featured Card */}
        <BentoCard title="Noor Sanctuary" className="md:col-span-2 bg-gradient-to-br from-matcha/5 via-white to-white border-matcha/10">
          <div className="flex justify-between items-center h-full">
            <div className="flex flex-col justify-between h-full">
              <p className="text-sm text-velvet-graphite/60 mb-6 font-serif italic">Hisnul Muslim • Seerah • Fiqh</p>
              <div className="flex gap-3">
                {['AR', 'FR', 'EN'].map(lang => (
                  <button key={lang} className="text-[9px] font-bold uppercase tracking-widest border border-matcha/20 text-matcha px-6 py-2 rounded-full hover:bg-matcha hover:text-white transition-all tactile-btn">
                    {lang}
                  </button>
                ))}
              </div>
            </div>
            <motion.div 
              animate={{ rotate: [0, 5, 0] }}
              transition={{ duration: 6, repeat: Infinity }}
              className="text-7xl opacity-20"
            >
              🕌
            </motion.div>
          </div>
        </BentoCard>

        {/* INSPIRATION SEARCH */}
        <BentoCard title="Inspo Engine" className="bg-gradient-to-br from-rose-quartz/20 to-white/30 border-rose-quartz/30">
          <div className="relative group">
            <input 
              placeholder="Search Outfits, PFPs..." 
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  const query = e.currentTarget.value;
                  if (query) {
                    window.open(`https://www.pinterest.com/search/pins/?q=${encodeURIComponent(query)}`, '_blank');
                  }
                }
              }}
              className="w-full bg-white border border-rose-quartz/30 rounded-full px-6 py-4 text-sm focus:ring-2 ring-misty-peony/30 outline-none shadow-sm transition-all placeholder:text-velvet-graphite/20"
            />
          </div>
          <div className="mt-6 flex gap-3 overflow-x-auto pb-2 no-scrollbar">
             {['#HijabInspo', '#CoquettePFP', '#OldMoney', '#SoftGirl'].map(tag => (
               <span 
                 key={tag}
                 onClick={() => window.open(`https://www.pinterest.com/search/pins/?q=${encodeURIComponent(tag.replace('#', ''))}`, '_blank')}
                 className="text-[9px] bg-white border border-rose-quartz/20 px-4 py-2 rounded-full whitespace-nowrap cursor-pointer hover:bg-misty-peony/10 hover:border-misty-peony/40 hover:shadow-sm transition-all tactile-btn font-bold text-velvet-graphite/60 uppercase tracking-widest"
               >
                 {tag}
               </span>
             ))}
          </div>
        </BentoCard>

        {/* AI HUB */}
        <BentoCard title="Intelligence Suite" className="bg-gradient-to-br from-indigo-50/30 to-white/30">
          <div className="grid grid-cols-3 gap-4">
            {[
              { name: 'Gemini', url: 'https://gemini.google.com', icon: '✨', color: 'text-blue-400' },
              { name: 'GPT', url: 'https://chat.openai.com', icon: '🧠', color: 'text-emerald-400' },
              { name: 'Kimi', url: 'https://kimi.moonshot.cn', icon: '🌙', color: 'text-misty-peony' }
            ].map(ai => (
              <button 
                key={ai.name} 
                onClick={() => window.open(ai.url, '_blank')}
                className="aspect-square flex flex-col items-center justify-center gap-3 bg-white rounded-3xl border border-rose-quartz/20 shadow-sm hover:shadow-lg hover:-translate-y-1.5 transition-all duration-500 tactile-btn group"
              >
                 <span className={`text-3xl group-hover:scale-110 transition-transform ${ai.color}`}>{ai.icon}</span>
                 <span className="text-[9px] font-bold uppercase tracking-widest text-velvet-graphite/40">{ai.name}</span>
              </button>
            ))}
          </div>
        </BentoCard>

      </div>
    </div>
  );
}
