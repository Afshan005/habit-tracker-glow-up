'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus } from 'lucide-react';
import { useData } from '@/lib/store';
import { cn } from '@/lib/utils';

const EMOJIS = ['⚡', '💪', '🧘', '🏃', '💧', '📖', '🙏', '🥗', '🛌', '✍️'];

export function AddNonNegModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { addNonNeg } = useData();
  const [name, setName] = useState('');
  const [icon, setIcon] = useState(EMOJIS[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    addNonNeg({ name: name.trim(), icon });
    setName(''); setIcon(EMOJIS[0]);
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
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md p-8 rounded-3xl shadow-2xl z-[70] border-2 border-blood/20"
            style={{ background: '#FFF9EB' }}
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-xs font-bold text-blood uppercase tracking-widest mb-1">Non-Negotiable ⚡</p>
                <h2 className="text-xl font-extrabold text-text-main">Add Must-Do</h2>
              </div>
              <button onClick={onClose} className="p-2 text-text-muted hover:text-blood hover:bg-blood/5 rounded-2xl transition-all">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-text-muted uppercase tracking-widest mb-2">Name</label>
                <input autoFocus type="text" value={name} onChange={e => setName(e.target.value)}
                  placeholder="e.g. Morning meditation"
                  className="w-full px-4 py-3 rounded-2xl border-2 border-blood/20 bg-white/70 text-text-main placeholder-text-muted/60 font-medium focus:border-blood/50 focus:bg-white outline-none transition-all" />
              </div>
              <div>
                <label className="block text-xs font-bold text-text-muted uppercase tracking-widest mb-2">Icon</label>
                <div className="flex flex-wrap gap-2">
                  {EMOJIS.map(e => (
                    <button key={e} type="button" onClick={() => setIcon(e)}
                      className={cn('w-10 h-10 flex items-center justify-center text-xl rounded-xl transition-all',
                        icon === e ? 'bg-blood/15 ring-2 ring-blood scale-110' : 'bg-sage/15 hover:bg-sage/30 hover:scale-110')}>
                      {e}
                    </button>
                  ))}
                </div>
              </div>
              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} type="submit"
                className="w-full py-4 bg-blood text-custard rounded-2xl font-extrabold shadow-lg shadow-blood/25 hover:bg-blood-light transition-colors flex items-center justify-center gap-2">
                <Plus size={20} strokeWidth={3} /> Add Non-Negotiable
              </motion.button>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
