import React from 'react';
import { Outlet, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Home, Sparkles, Moon, BookOpen, Heart, PlayCircle } from 'lucide-react';
import { clsx } from 'clsx';

const SidebarItem = ({ to, icon: Icon, label, active }: { to: string, icon: any, label: string, active: boolean }) => (
  <NavLink
    to={to}
    className={clsx(
      'group flex items-center gap-4 px-6 py-4 cursor-pointer transition-all duration-500 rounded-2xl',
      active ? 'bg-white shadow-xl shadow-pink-100/50' : 'hover:bg-white/40'
    )}
  >
    <span className={clsx('text-xl transition-transform', active ? 'scale-110 text-misty-peony' : 'opacity-50 group-hover:opacity-100')}>
      <Icon size={22} />
    </span>
    <span className={clsx(
      'text-[10px] uppercase tracking-[0.25em] font-bold transition-colors',
      active ? 'text-velvet-graphite' : 'text-stone-400 group-hover:text-stone-600'
    )}>
      {label}
    </span>
    {active && (
      <motion.div 
        layoutId="indicator" 
        className="ml-auto w-1.5 h-1.5 rounded-full bg-misty-peony" 
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      />
    )}
  </NavLink>
);

export default function Layout() {
  const location = useLocation();
  const menu = [
    { to: '/', icon: Home, label: 'Dashboard' },
    { to: '/noor', icon: Moon, label: 'Noor Vault' },
    { to: '/play', icon: PlayCircle, label: 'Cinema' },
    { to: '/inspo', icon: Sparkles, label: 'Boutiques' },
    { to: '/vault', icon: BookOpen, label: 'Idea Vault' },
    { to: '/psychology', icon: Heart, label: 'Psychology' },
  ];

  return (
    <div className="flex min-h-screen bg-rosewater-pearl font-sans selection:bg-rose-quartz/30">
      {/* ELITE SIDEBAR */}
      <aside className="hidden lg:flex w-80 p-8 flex-col sidebar-glass fixed h-full z-50">
        <div className="mb-12 px-6">
          <h1 className="font-serif text-4xl italic tracking-tighter text-velvet-graphite">Sœur.</h1>
          <div className="h-[1px] w-8 bg-misty-peony mt-2" />
        </div>

        <nav className="flex-1 space-y-2">
          {menu.map(item => (
            <SidebarItem 
              key={item.to}
              {...item}
              active={location.pathname === item.to}
            />
          ))}
        </nav>

        {/* PROFILE SECTION */}
        <div className="mt-auto p-6 rounded-[2rem] bg-gradient-to-br from-white/60 to-transparent border border-white/40 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-rose-quartz border-2 border-white flex items-center justify-center text-[10px] font-bold text-velvet-graphite">SM</div>
            <div>
              <p className="text-[10px] font-bold text-velvet-graphite uppercase tracking-widest leading-none mb-1">Serine & Maria</p>
              <p className="text-[9px] text-misty-peony italic">BBA, Algeria</p>
            </div>
          </div>
        </div>
      </aside>

      {/* MOBILE NAV (Bottom Bar) */}
      <nav className="lg:hidden fixed bottom-6 left-6 right-6 h-20 glass rounded-[2.5rem] z-50 flex items-center justify-around px-4 border border-white/40">
        {menu.slice(0, 5).map(({ to, icon: Icon, label }) => {
          const active = location.pathname === to;
          return (
            <NavLink
              key={to}
              to={to}
              className={clsx(
                'flex flex-col items-center gap-1 p-2 transition-all duration-300',
                active ? 'text-misty-peony scale-110' : 'text-stone-400'
              )}
            >
              <Icon size={20} />
              <span className="text-[8px] uppercase tracking-widest font-bold">{label.split(' ')[0]}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 lg:ml-80 p-6 lg:p-12 pb-32 lg:pb-12 min-h-screen">
        <div className="max-w-6xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div 
              key={location.pathname}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
