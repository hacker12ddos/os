import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Palette, MessageCircle, Sparkles, Camera, Film, BookOpen, Bot, ExternalLink, PlayCircle, X, Download, Plus, Trash2, Edit3, Move } from 'lucide-react';
import { clsx } from 'clsx';
import { AnalysisEngine } from '../utils/AnalysisEngine';
import { ENTERTAINMENT_MOVIES, COURSES_DATA } from '../data/localData';
import { useAppStore, VisionBoardItem } from '../store/useAppStore';
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove, SortableContext, sortableKeyboardCoordinates, rectSortingStrategy, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import html2canvas from 'html2canvas';

function SortableVisionItem({ item, onUpdateText, onRemove }: { item: VisionBoardItem, onUpdateText: (text: string) => void, onRemove: () => void }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: item.id });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 10 : 1,
  };
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(item.text);

  return (
    <div 
      ref={setNodeRef} 
      style={style} 
      className={clsx(
        "rounded-[2.5rem] overflow-hidden shadow-sm relative group aspect-square border-2 border-white/40 bg-white/20 backdrop-blur-sm transition-all duration-500",
        isDragging && "shadow-2xl scale-105 opacity-90 rotate-2"
      )}
    >
      <img src={item.url} alt="Vision Board" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
      <div className="absolute inset-0 bg-gradient-to-t from-velvet-graphite/60 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
      
      {/* Drag Handle */}
      <div 
        {...attributes} 
        {...listeners}
        className="absolute top-4 left-4 w-10 h-10 bg-white/20 backdrop-blur-md text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all cursor-grab active:cursor-grabbing hover:bg-white/40 border border-white/20"
      >
        <Move size={16} />
      </div>

      {/* Text Overlay */}
      <div className="absolute inset-0 flex items-center justify-center p-6 pointer-events-none">
        <div className="pointer-events-auto w-full">
          {isEditing ? (
            <input 
              autoFocus
              value={text}
              onChange={e => setText(e.target.value)}
              onBlur={() => { setIsEditing(false); onUpdateText(text); }}
              onKeyDown={e => { if (e.key === 'Enter') { setIsEditing(false); onUpdateText(text); } }}
              className="bg-white/30 backdrop-blur-xl text-white px-4 py-3 rounded-2xl text-center font-serif text-xl w-full border border-white/50 focus:outline-none focus:ring-2 focus:ring-misty-peony/50 shadow-2xl"
            />
          ) : (
            <h3 
              onClick={() => setIsEditing(true)}
              className="text-white font-serif text-2xl font-medium text-center drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)] cursor-text hover:scale-105 transition-transform italic"
            >
              {item.text || 'Add Vision...'}
            </h3>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="absolute top-4 right-4 flex gap-2">
        <button 
          onClick={() => setIsEditing(true)}
          className="w-10 h-10 bg-white/20 backdrop-blur-md text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:bg-white/40 border border-white/20"
        >
          <Edit3 size={16} />
        </button>
        <button 
          onClick={(e) => { e.stopPropagation(); onRemove(); }}
          className="w-10 h-10 bg-white/20 backdrop-blur-md text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:bg-misty-peony/80 border border-white/20"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
}

export default function Entertainment() {
  const [activeTab, setActiveTab] = useState<'vision' | 'future' | 'movies' | 'courses' | 'ai'>('vision');
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState([
    { sender: 'future', text: 'Hey! I see you\'ve been keeping up with your routines. Keep it up, our life looks amazing in 2030! ✨' }
  ]);
  const [selectedMovieId, setSelectedMovieId] = useState<string | null>(null);
  const activeMovie = ENTERTAINMENT_MOVIES.find(m => m.id === selectedMovieId);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);

  const { visionBoard, addVisionItem, updateVisionItem, reorderVisionItems, removeVisionItem } = useAppStore();

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragEnd = (event: any) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const oldIndex = visionBoard.findIndex((i) => i.id === active.id);
      const newIndex = visionBoard.findIndex((i) => i.id === over.id);
      reorderVisionItems(arrayMove(visionBoard, oldIndex, newIndex));
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const url = event.target?.result as string;
      addVisionItem({
        url,
        text: 'New Vision'
      });
    };
    reader.readAsDataURL(file);
  };

  const handleSaveBoard = async () => {
    if (!boardRef.current) return;
    
    try {
      const canvas = await html2canvas(boardRef.current, {
        useCORS: true,
        backgroundColor: '#FFF5F7',
        scale: 2,
        logging: false,
      });
      
      const link = document.createElement('a');
      link.download = `my-vision-board-${new Date().toISOString().split('T')[0]}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (err) {
      console.error('Failed to save board:', err);
    }
  };

  const handleSendMessage = () => {
    if (!chatInput.trim()) return;
    
    setMessages(prev => [...prev, { sender: 'me', text: chatInput }]);
    
    // Simulate AI response based on local data
    setTimeout(() => {
      const productivity = AnalysisEngine.getProductivityPattern();
      const habitPercentage = AnalysisEngine.getHabitCompletionPercentage();
      
      let response = '';
      if (chatInput.toLowerCase().includes('habit') || chatInput.toLowerCase().includes('routine')) {
        response = `Our consistency is at ${habitPercentage}%. ${habitPercentage > 50 ? 'We are doing great!' : 'We need to focus a bit more on our daily rituals.'}`;
      } else if (chatInput.toLowerCase().includes('study') || chatInput.toLowerCase().includes('work')) {
        response = `Looking at our past, ${productivity.toLowerCase()} It really paid off in the end!`;
      } else {
        response = "I'm so proud of us. Just keep focusing on the daily habits and the rest will follow. 🌸";
      }
      
      setMessages(prev => [...prev, { sender: 'future', text: response }]);
    }, 1000);
    
    setChatInput('');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      {/* Video Player Modal */}
      <AnimatePresence>
        {activeMovie && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10"
          >
            <div className="absolute inset-0 bg-velvet-graphite/90 backdrop-blur-xl" onClick={() => setSelectedMovieId(null)} />
            
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="relative w-full max-w-5xl aspect-video bg-black rounded-[2rem] overflow-hidden shadow-2xl border border-white/10"
            >
              <button 
                onClick={() => setSelectedMovieId(null)}
                className="absolute top-6 right-6 z-10 w-12 h-12 bg-white/10 backdrop-blur-md text-white rounded-full flex items-center justify-center hover:bg-white/20 transition-all tactile-btn"
              >
                <X size={24} />
              </button>
              
              <iframe 
                src={`${activeMovie.trailerUrl}?autoplay=1`}
                className="w-full h-full"
                allow="autoplay; encrypted-media"
                allowFullScreen
                title={activeMovie.title}
              />
              
              <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black/80 to-transparent flex justify-between items-end">
                <div>
                  <h2 className="text-white font-serif text-3xl italic mb-2">{activeMovie.title}</h2>
                  <p className="text-white/60 text-xs uppercase tracking-[0.2em] font-bold">{activeMovie.year} • Official Trailer</p>
                </div>
                <button 
                  onClick={() => window.open(`https://himovies.sx/search/${activeMovie.title.replace(/\s+/g, '-')}`, '_blank')}
                  className="bg-misty-peony text-white px-6 py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-misty-peony/80 transition-all tactile-btn flex items-center gap-2 pointer-events-auto"
                >
                  <ExternalLink size={14} /> Watch Full Movie
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <header className="pt-8 pb-4">
        <h1 className="text-5xl font-serif italic tracking-tighter text-velvet-graphite mb-2">
          Cinema <span className="text-misty-peony">&</span> Play
        </h1>
        <p className="text-[10px] text-velvet-graphite/40 uppercase tracking-[0.3em] font-bold">
          Entertainment, Growth & AI
        </p>
      </header>

      {/* Tabs */}
      <div className="flex gap-2 bg-white/30 p-1.5 rounded-[2rem] sidebar-glass shadow-sm overflow-x-auto snap-x no-scrollbar">
        {[
          { id: 'vision', label: 'Vision', icon: Camera },
          { id: 'future', label: 'Future', icon: Sparkles },
          { id: 'movies', label: 'Movies', icon: Film },
          { id: 'courses', label: 'Courses', icon: BookOpen },
          { id: 'ai', label: 'AI Hub', icon: Bot },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={clsx(
              "snap-start shrink-0 flex-1 py-3 px-4 rounded-2xl text-[10px] font-bold uppercase tracking-[0.15em] transition-all tactile-btn flex items-center justify-center gap-2",
              activeTab === tab.id ? "bg-white shadow-lg text-velvet-graphite" : "text-stone-400 hover:text-stone-600"
            )}
          >
            <tab.icon size={14} strokeWidth={2.5} />
            <span className="hidden md:inline">{tab.label}</span>
          </button>
        ))}
      </div>

      {activeTab === 'vision' && (
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-10"
        >
          {/* Vision Board Header */}
          <div className="text-center space-y-3 py-4">
            <h2 className="text-4xl font-serif italic text-velvet-graphite tracking-tighter">
              My <span className="text-misty-peony">Vision</span> Board
            </h2>
            <p className="text-[10px] text-velvet-graphite/40 uppercase tracking-[0.4em] font-bold">
              Visualize your highest self
            </p>
            <div className="w-12 h-[1px] bg-misty-peony/30 mx-auto mt-4" />
          </div>

          <div className="flex flex-col md:flex-row gap-6">
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="flex-1 glass rounded-[3rem] p-10 shadow-sm flex flex-col items-center justify-center min-h-[200px] border-dashed border-2 border-misty-peony/20 hover:bg-white/50 transition-all cursor-pointer group tactile-btn relative overflow-hidden"
            >
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-misty-peony/5 rounded-full blur-3xl group-hover:bg-misty-peony/10 transition-colors" />
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleImageUpload} 
                className="hidden" 
                accept="image/*"
              />
              <div className="w-20 h-20 rounded-full bg-misty-peony/10 flex items-center justify-center text-misty-peony mb-6 group-hover:scale-110 transition-transform shadow-inner border border-white/40">
                <Plus size={32} />
              </div>
              <h3 className="font-serif text-2xl italic font-medium mb-2 text-velvet-graphite">Manifest New Vision</h3>
              <p className="text-[10px] text-velvet-graphite/40 uppercase tracking-[0.2em] font-bold">Upload from your gallery</p>
            </div>

            <button 
              onClick={handleSaveBoard}
              className="md:w-64 glass rounded-[3rem] p-10 shadow-sm flex flex-col items-center justify-center border border-white/40 hover:bg-white/50 transition-all cursor-pointer group tactile-btn relative overflow-hidden"
            >
              <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-velvet-graphite/5 rounded-full blur-3xl group-hover:bg-velvet-graphite/10 transition-colors" />
              <div className="w-20 h-20 rounded-full bg-velvet-graphite/5 flex items-center justify-center text-velvet-graphite mb-6 group-hover:scale-110 transition-transform shadow-inner border border-white/40">
                <Download size={28} />
              </div>
              <h3 className="font-serif text-2xl italic font-medium mb-2 text-velvet-graphite">Export Board</h3>
              <p className="text-[10px] text-velvet-graphite/40 uppercase tracking-[0.2em] font-bold">Save as high-res PNG</p>
            </button>
          </div>

          <div ref={boardRef} className="p-8 md:p-12 rounded-[4rem] bg-rosewater-pearl/20 border border-white/40 shadow-inner relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(233, 150, 122, 0.1) 1px, transparent 0)', backgroundSize: '40px 40px' }} />
            
            <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
              <SortableContext items={visionBoard.map(i => i.id)} strategy={rectSortingStrategy}>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
                  {visionBoard.map((item) => (
                    <SortableVisionItem 
                      key={item.id} 
                      item={item} 
                      onUpdateText={(text) => updateVisionItem(item.id, { text })}
                      onRemove={() => removeVisionItem(item.id)}
                    />
                  ))}
                </div>
              </SortableContext>
            </DndContext>
          </div>
        </motion.div>
      )}

      {activeTab === 'future' && (
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          <div className="glass rounded-3xl p-6 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-20">
              <Sparkles size={100} className="text-champagne" />
            </div>
            
            <h2 className="font-serif text-2xl font-medium mb-2 relative z-10">Chat with 2030 You</h2>
            <p className="text-sm text-ink/70 mb-6 relative z-10 max-w-[80%]">
              Based on your current habits and goals, here's what your future self might say.
            </p>

            <div className="space-y-4 mb-6 relative z-10 max-h-[300px] overflow-y-auto pr-2">
              {messages.map((msg, i) => (
                <div key={i} className={clsx("flex gap-3", msg.sender === 'me' && "flex-row-reverse")}>
                  <div className={clsx("w-8 h-8 rounded-full flex items-center justify-center shrink-0", msg.sender === 'me' ? "bg-matcha/30" : "bg-rosewater/30")}>
                    <span className="text-xs">{msg.sender === 'me' ? 'Me' : '👩🏻‍💻'}</span>
                  </div>
                  <div className={clsx("p-3 rounded-2xl text-sm", msg.sender === 'me' ? "bg-matcha/20 rounded-tr-none" : "bg-white/60 rounded-tl-none")}>
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            <div className="relative z-10">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Ask your future self..."
                className="w-full bg-white/80 border border-white/40 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-rosewater/50 shadow-sm placeholder:text-ink/40 font-medium tactile-btn"
              />
              <button 
                onClick={handleSendMessage}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-ink text-white p-2 rounded-xl hover:bg-ink/80 transition-colors tactile-btn"
              >
                <MessageCircle size={16} />
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {activeTab === 'movies' && (
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          <div className="flex justify-between items-center">
            <h2 className="text-xs font-bold uppercase tracking-wider text-ink/60 flex items-center gap-2">
              <Film size={14} /> Curated Watchlist
            </h2>
            <div className="flex items-center gap-3">
              <span className="text-[10px] uppercase tracking-wider font-bold text-ink/40 bg-white/50 px-3 py-1 rounded-full">Clean Filter On</span>
              <button 
                onClick={() => window.open('https://himovies.sx/home', '_blank')}
                className="text-[10px] uppercase tracking-wider font-bold text-misty-peony bg-misty-peony/10 px-3 py-1 rounded-full hover:bg-misty-peony/20 transition-all tactile-btn"
              >
                Full Library
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {ENTERTAINMENT_MOVIES.map((movie) => (
              <div 
                key={movie.id} 
                onClick={() => setSelectedMovieId(movie.id)}
                className="rounded-[2.5rem] overflow-hidden premium-card relative group aspect-[2/3] tactile-btn cursor-pointer"
              >
                <img 
                  src={movie.cover} 
                  alt={movie.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-velvet-graphite/90 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                <div className="absolute inset-0 flex flex-col justify-end p-6 transform translate-y-2 group-hover:translate-y-0 transition-transform">
                  <h3 className="text-white font-serif text-xl italic leading-tight mb-1">{movie.title}</h3>
                  <p className="text-white/60 text-[10px] uppercase tracking-widest font-bold">{movie.year}</p>
                  <div className="mt-4 flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] font-bold text-misty-peony opacity-0 group-hover:opacity-100 transition-opacity delay-100">
                    <PlayCircle size={14} strokeWidth={3} /> Play Trailer
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {activeTab === 'courses' && (
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-4"
        >
          <h2 className="text-xs font-bold uppercase tracking-wider text-ink/60 mb-4 flex items-center gap-2">
            <BookOpen size={14} /> Free Learning
          </h2>
          
          <div className="grid gap-4">
            {COURSES_DATA.map((course) => (
              <div key={course.id} className="glass rounded-2xl p-5 flex flex-col gap-3 hover:bg-white/70 transition-colors cursor-pointer group tactile-btn">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-serif text-lg font-medium group-hover:text-indigo-500 transition-colors">{course.title}</h3>
                    <p className="text-xs text-ink/50 font-medium mt-2 uppercase tracking-wider">
                      {course.platform} • {course.language}
                    </p>
                  </div>
                  <ExternalLink size={16} className="text-ink/30 group-hover:text-indigo-400 transition-colors" />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {activeTab === 'ai' && (
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          <div className="glass rounded-3xl p-6 shadow-sm">
            <h2 className="font-serif text-xl font-medium mb-2 flex items-center gap-2">
              <Bot size={20} className="text-indigo-400" />
              Multi-AI Hub
            </h2>
            <p className="text-sm text-ink/70 mb-6">
              Access your favorite AI assistants directly. API keys are stored locally on your device.
            </p>

            <div className="space-y-4">
              <a href="https://gemini.google.com" target="_blank" rel="noopener noreferrer" className="block glass rounded-2xl p-4 hover:bg-white/70 transition-colors tactile-btn group">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">
                      <Sparkles size={20} />
                    </div>
                    <div>
                      <h3 className="font-medium text-sm">Google Gemini</h3>
                      <p className="text-xs text-ink/50">Advanced reasoning & creativity</p>
                    </div>
                  </div>
                  <ExternalLink size={16} className="text-ink/30 group-hover:text-blue-500 transition-colors" />
                </div>
              </a>

              <a href="https://chat.openai.com" target="_blank" rel="noopener noreferrer" className="block glass rounded-2xl p-4 hover:bg-white/70 transition-colors tactile-btn group">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
                      <MessageCircle size={20} />
                    </div>
                    <div>
                      <h3 className="font-medium text-sm">ChatGPT</h3>
                      <p className="text-xs text-ink/50">General purpose assistant</p>
                    </div>
                  </div>
                  <ExternalLink size={16} className="text-ink/30 group-hover:text-emerald-500 transition-colors" />
                </div>
              </a>

              <a href="https://kimi.moonshot.cn" target="_blank" rel="noopener noreferrer" className="block glass rounded-2xl p-4 hover:bg-white/70 transition-colors tactile-btn group">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center">
                      <Bot size={20} />
                    </div>
                    <div>
                      <h3 className="font-medium text-sm">Kimi</h3>
                      <p className="text-xs text-ink/50">Long-context analysis</p>
                    </div>
                  </div>
                  <ExternalLink size={16} className="text-ink/30 group-hover:text-rose-500 transition-colors" />
                </div>
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
