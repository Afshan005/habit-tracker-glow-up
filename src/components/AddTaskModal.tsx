'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus } from 'lucide-react';
import { useData } from '@/lib/store';

export function AddTaskModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { addTask } = useData();
  const [title, setTitle] = useState('');
  const [note, setNote] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addTask({ title: title.trim(), note: note.trim() || undefined });
    setTitle(''); setNote('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose} className="fixed inset-0 bg-text-main/25 backdrop-blur-sm z-[60]" />
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 24 }} animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 24 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md p-8 rounded-3xl shadow-2xl z-[70] border border-sage/30"
            style={{ background: '#FFF9EB' }}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-extrabold text-text-main">New Task ✅</h2>
              <button onClick={onClose} className="p-2 text-text-muted hover:text-blood hover:bg-blood/5 rounded-2xl transition-all">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-text-muted uppercase tracking-widest mb-2">Task</label>
                <input autoFocus type="text" value={title} onChange={e => setTitle(e.target.value)}
                  placeholder="e.g. Reply to emails"
                  className="w-full px-4 py-3 rounded-2xl border-2 border-sage/30 bg-white/70 text-text-main placeholder-text-muted/60 font-medium focus:border-blood/40 focus:bg-white outline-none transition-all" />
              </div>
              <div>
                <label className="block text-xs font-bold text-text-muted uppercase tracking-widest mb-2">Note (optional)</label>
                <input type="text" value={note} onChange={e => setNote(e.target.value)}
                  placeholder="Any extra details…"
                  className="w-full px-4 py-3 rounded-2xl border-2 border-sage/30 bg-white/70 text-text-main placeholder-text-muted/60 font-medium focus:border-blood/40 focus:bg-white outline-none transition-all" />
              </div>
              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} type="submit"
                className="w-full py-4 bg-blood text-custard rounded-2xl font-extrabold shadow-lg shadow-blood/25 hover:bg-blood-light transition-colors flex items-center justify-center gap-2">
                <Plus size={20} strokeWidth={3} /> Add Task
              </motion.button>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
