import { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Instagram, ExternalLink, Sparkles } from 'lucide-react';
import Fuse from 'fuse.js';
import { ALGERIAN_SHOPS, SEARCH_CATEGORIES } from '../data/localData';

const fuse = new Fuse(ALGERIAN_SHOPS, {
  keys: ['name', 'category'],
  threshold: 0.3,
});

export default function InspoSpace() {
  const [searchQuery, setSearchQuery] = useState('');
  
  const results = searchQuery 
    ? fuse.search(searchQuery).map(result => result.item)
    : ALGERIAN_SHOPS;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <header className="pt-8 pb-6">
        <h1 className="text-6xl font-serif text-velvet-graphite tracking-tighter mb-2">
          Inspo <span className="italic text-misty-peony">Space</span>
        </h1>
        <p className="text-velvet-graphite/40 uppercase tracking-[0.4em] text-[10px] font-bold">
          Curated Algerian Directory & Moodboard
        </p>
      </header>

      {/* Search Bar */}
      <div className="relative group">
        <div className="absolute inset-0 bg-gradient-to-r from-rose-quartz/20 to-champagne/20 rounded-full blur-xl opacity-50 group-focus-within:opacity-100 transition-opacity duration-500" />
        <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-ink/40 group-focus-within:text-rose-900 transition-colors z-10" size={20} />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search boutiques, styles, or inspiration..."
          className="relative w-full bg-white/60 backdrop-blur-2xl border border-white/80 rounded-full pl-14 pr-6 py-4.5 text-sm focus:outline-none focus:ring-2 focus:ring-rose-quartz/50 shadow-[0_8px_32px_rgba(0,0,0,0.03)] placeholder:text-ink/40 font-medium transition-all text-ink"
        />
      </div>

      {/* Categories */}
      <div className="flex gap-3 overflow-x-auto pb-4 pt-2 snap-x custom-scroll">
        {SEARCH_CATEGORIES.map(cat => (
          <button key={cat.id} className="snap-start shrink-0 bg-gradient-to-br from-white/80 to-white/40 backdrop-blur-xl border border-white/80 px-6 py-3 rounded-full text-[11px] font-bold uppercase tracking-widest flex items-center gap-2.5 hover:bg-white hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 tactile-btn text-ink/80">
            <span className="text-lg drop-shadow-sm">{cat.icon}</span>
            {cat.label}
          </button>
        ))}
      </div>

      {/* Directory Grid */}
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-velvet-graphite/50">
            Local Directory
          </h2>
          <span className="text-[10px] font-bold text-dusty-rose-gold bg-rose-quartz/20 px-3 py-1 rounded-full">{results.length} Boutiques</span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {results.map((shop) => (
            <motion.div 
              key={shop.id} 
              layout
              className="group relative overflow-hidden rounded-[3rem] bg-white border border-rose-quartz/30 p-8 hover:shadow-2xl hover:shadow-pink-100/50 transition-all duration-700 premium-card"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="w-12 h-12 rounded-2xl bg-rosewater-pearl flex items-center justify-center text-xl group-hover:scale-110 transition-transform">
                  {shop.location === 'BBA' ? '💎' : '🛍️'}
                </div>
                {shop.location && (
                  <span className="text-[9px] font-bold bg-misty-peony/10 text-misty-peony px-3 py-1 rounded-full uppercase tracking-widest">
                    {shop.location} Local
                  </span>
                )}
              </div>
              
              <h4 className="text-2xl font-serif italic text-velvet-graphite mb-1">{shop.name}</h4>
              <p className="text-[10px] text-stone-400 uppercase tracking-[0.2em] mb-6">{shop.category}</p>
              
              <div className="flex items-center justify-between">
                <a 
                  href={`https://instagram.com/${shop.handle.replace('@', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-stone-300 group-hover:text-misty-peony transition-colors"
                >
                  <span className="text-[10px] font-bold tracking-wider">@{shop.handle}</span>
                  <ExternalLink size={12} strokeWidth={3} />
                </a>
                
                <div className="w-8 h-8 rounded-full bg-rosewater-pearl flex items-center justify-center text-misty-peony opacity-0 group-hover:opacity-100 transition-opacity">
                  <Instagram size={14} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Pinterest Explore & Search */}
      <div className="pt-8 pb-12 space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-ink/50 mb-2 flex items-center gap-2">
              <Sparkles size={14} className="text-misty-peony" /> Pinterest Explore
            </h2>
            <p className="text-velvet-graphite/40 text-[10px] uppercase tracking-widest font-bold">Discover your next aesthetic</p>
          </div>
          
          <div className="w-full md:w-auto flex gap-2">
            <input 
              type="text"
              placeholder="Search Pinterest..."
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  window.open(`https://www.pinterest.com/search/pins/?q=${encodeURIComponent(e.currentTarget.value)}`, '_blank');
                }
              }}
              className="bg-white/60 border border-rose-quartz/30 rounded-full px-6 py-3 text-xs focus:ring-2 ring-misty-peony/20 outline-none shadow-sm transition-all placeholder:text-velvet-graphite/20 w-full md:w-64"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Featured Boards */}
          {[
            { title: 'Coquette Aesthetic', id: '494903446563464842' },
            { title: 'Old Money Style', id: '494903446563464843' },
            { title: 'Modest Fashion', id: '494903446563464844' }
          ].map((board, i) => (
            <div key={i} className="rounded-[2.5rem] p-2 shadow-[0_8px_32px_rgba(0,0,0,0.04)] overflow-hidden h-[400px] relative bg-white/20 border border-white/40 backdrop-blur-xl group hover:shadow-2xl transition-all duration-700">
              <div className="absolute top-6 left-6 z-10">
                <span className="bg-white/80 backdrop-blur-md text-[9px] font-bold uppercase tracking-widest px-4 py-2 rounded-full border border-rose-quartz/20 shadow-sm">
                  {board.title}
                </span>
              </div>
              <iframe 
                src={`https://assets.pinterest.com/ext/embed.html?id=${board.id}`} 
                height="400" 
                width="100%" 
                frameBorder="0" 
                scrolling="no" 
                className="w-full h-full rounded-[2rem]"
                title={board.title}
              ></iframe>
              <div className="absolute inset-0 bg-gradient-to-t from-rose-quartz/20 to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>
      </div>

      {/* Vision Board Preview */}
      <div className="pb-24">
        <div className="premium-card rounded-[3rem] p-10 bg-gradient-to-br from-rosewater-pearl/50 to-white border border-rose-quartz/30 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-misty-peony/5 rounded-full -mr-32 -mt-32 blur-3xl group-hover:bg-misty-peony/10 transition-colors duration-1000" />
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 relative z-10">
            <div className="max-w-md">
              <h2 className="text-5xl font-serif italic text-velvet-graphite tracking-tighter mb-4">Vision <span className="text-misty-peony">Board</span></h2>
              <p className="text-velvet-graphite/50 text-base font-serif italic leading-relaxed mb-8">
                "Visualize your highest self, then start showing up as her."
              </p>
              <button 
                onClick={() => window.location.href = '/entertainment'}
                className="bg-velvet-graphite text-white px-8 py-4 rounded-2xl text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-stone-800 transition-all shadow-xl shadow-stone-200 tactile-btn"
              >
                Open Full Board
              </button>
            </div>
            
            <div className="grid grid-cols-2 gap-4 w-full md:w-1/2">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="aspect-square rounded-3xl overflow-hidden border border-white shadow-md hover:scale-105 transition-transform duration-700">
                  <img src={`https://picsum.photos/seed/vision_${i}/300/300`} alt="Vision" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
