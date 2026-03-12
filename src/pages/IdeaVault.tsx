import React, { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import { useAppStore } from '../store/useAppStore';
import { motion } from 'motion/react';

export default function IdeaVault() {
  const { notes, addNote, updateNote } = useAppStore();
  const [activeNoteId, setActiveNoteId] = useState<string | null>(notes.length > 0 ? notes[0].id : null);

  const activeNote = notes.find(n => n.id === activeNoteId);

  const handleSaveNote = (content: string) => {
    if (activeNoteId) {
      updateNote(activeNoteId, { content });
    }
  };

  const handleTitleChange = (title: string) => {
    if (activeNoteId) {
      updateNote(activeNoteId, { title });
    }
  };

  const handleNewNote = () => {
    addNote({
      title: 'Untitled Note',
      content: '',
      tags: [],
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8 pb-24 h-[calc(100vh-100px)]"
    >
      <header className="pt-8 pb-4">
        <h1 className="text-5xl font-serif italic tracking-tighter text-velvet-graphite mb-2">
          Idea <span className="text-misty-peony">Vault</span>
        </h1>
        <p className="text-[10px] text-velvet-graphite/40 uppercase tracking-[0.3em] font-bold">
          Obsidian Clone & Knowledge Graph
        </p>
      </header>

      <div className="flex flex-col md:flex-row h-full rounded-[3rem] bg-white border border-rose-quartz/30 shadow-2xl shadow-pink-100/20 overflow-hidden">
        {/* Sidebar: Note List */}
        <div className="w-full md:w-1/3 bg-rosewater-pearl/30 border-b md:border-b-0 md:border-r border-rose-quartz/20 p-8 flex flex-col max-h-[30%] md:max-h-full">
          <h3 className="font-serif italic text-2xl mb-8 text-velvet-graphite">The Vault</h3>
          <div className="flex-1 space-y-3 overflow-y-auto custom-scroll pr-2">
            {notes.map((note) => (
              <div 
                key={note.id}
                onClick={() => setActiveNoteId(note.id)}
                className={`p-5 rounded-2xl cursor-pointer text-[11px] font-bold tracking-wide transition-all duration-500 ${
                  activeNoteId === note.id 
                    ? 'bg-white shadow-xl shadow-pink-100/50 border border-rose-quartz/30 text-velvet-graphite' 
                    : 'text-stone-400 hover:text-misty-peony'
                }`}
              >
                {note.title || 'Untitled Note'}
              </div>
            ))}
            <button 
              onClick={handleNewNote}
              className="w-full py-4 mt-6 border-2 border-dashed border-rose-quartz/30 rounded-2xl text-[10px] text-stone-400 uppercase tracking-widest hover:bg-white hover:text-misty-peony hover:border-misty-peony/40 transition-all tactile-btn"
            >
              + New Note
            </button>
          </div>
        </div>

        {/* Main Editor: Obsidian Style */}
        <div className="flex-1 flex flex-col p-8 md:p-12 overflow-hidden bg-white">
          {activeNote ? (
            <>
              <input 
                className="text-3xl font-serif italic text-velvet-graphite border-none outline-none mb-8 bg-transparent tracking-tight"
                value={activeNote.title}
                onChange={(e) => handleTitleChange(e.target.value)}
                placeholder="Untitled Note"
              />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 h-full overflow-hidden">
                {/* Editor Side */}
                <textarea 
                  className="w-full h-full bg-rosewater-pearl/20 rounded-[2.5rem] p-8 text-sm font-mono text-velvet-graphite/70 outline-none border border-rose-quartz/20 focus:border-misty-peony/40 transition-all resize-none custom-scroll shadow-inner"
                  placeholder="Write your thoughts... use [[link]] to connect ideas"
                  value={activeNote.content}
                  onChange={(e) => handleSaveNote(e.target.value)}
                />
                
                {/* Preview Side (Markdown) */}
                <div className="hidden md:block prose prose-stone prose-sm h-full overflow-y-auto pr-6 custom-scroll">
                   <div className="markdown-body">
                     <ReactMarkdown>{activeNote.content}</ReactMarkdown>
                   </div>
                </div>
              </div>
              
              {/* Creative Linking Indicator */}
              {(activeNote.content.includes('@Maria') || activeNote.content.includes('@Serine')) && (
                <div className="mt-6 flex items-center gap-3 bg-misty-peony/5 self-start px-4 py-2 rounded-full border border-misty-peony/10">
                   <div className="h-2 w-2 rounded-full bg-misty-peony animate-pulse" />
                   <span className="text-[9px] text-misty-peony uppercase tracking-widest font-bold">Sister-Sync Active: Note linked</span>
                </div>
              )}
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-stone-300 text-lg italic font-serif">
              Select or create a note to begin.
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
