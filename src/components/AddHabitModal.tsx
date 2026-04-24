'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus } from 'lucide-react';
import { useData } from '@/lib/store';
import { Frequency } from '@/lib/types';
import { cn } from '@/lib/utils';

const HABIT_COLORS = ['#5D0D18', '#9FB2AC', '#C8843A', '#7A9490', '#A3162A', '#C5D4D0'];
const EMOJIS = ['💧', '🏃', '📚', '🧘', '🍎', '😴', '💊', '💻', '🎸', '🌱'];

export function AddHabitModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { addHabit } = useData();
  const [name, setName] = useState('');
  const [icon, setIcon] = useState(EMOJIS[0]);
  const [color, setColor] = useState(HABIT_COLORS[0]);
  const [frequency, setFrequency] = useState<Frequency>('daily');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    addHabit({ name: name.trim(), icon, color, frequency });
    setName('');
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
            <div className="flex items-center justify-between mb-7">
              <h2 className="text-xl font-extrabold text-text-main">New Habit ✨</h2>
              <button onClick={onClose} className="p-2 text-text-muted hover:text-blood hover:bg-blood/5 rounded-2xl transition-all">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-text-muted uppercase tracking-widest mb-2">Name</label>
                <input autoFocus type="text" value={name} onChange={e => setName(e.target.value)}
                  placeholder="e.g. Morning Yoga"
                  className="w-full px-4 py-3 rounded-2xl border-2 border-sage/30 bg-white/70 text-text-main placeholder-text-muted/60 font-medium focus:border-blood/40 focus:bg-white outline-none transition-all" />
              </div>
              <div>
                <label className="block text-xs font-bold text-text-muted uppercase tracking-widest mb-2">Icon</label>
                <div className="flex flex-wrap gap-2">
                  {EMOJIS.map(e => (
                    <button key={e} type="button" onClick={() => setIcon(e)}
                      className={cn('w-10 h-10 flex items-center justify-center text-xl rounded-xl transition-all',
                        icon === e ? 'bg-blood/10 ring-2 ring-blood scale-110' : 'bg-sage/15 hover:bg-sage/30 hover:scale-110')}>
                      {e}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-text-muted uppercase tracking-widest mb-2">Color</label>
                <div className="flex gap-3">
                  {HABIT_COLORS.map(c => (
                    <button key={c} type="button" onClick={() => setColor(c)}
                      className={cn('w-8 h-8 rounded-full transition-all hover:scale-110', color === c ? 'ring-2 ring-offset-2 ring-blood scale-110' : '')}
                      style={{ backgroundColor: c }} />
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-text-muted uppercase tracking-widest mb-2">Frequency</label>
                <div className="flex gap-2">
                  {(['daily', 'weekly'] as const).map(f => (
                    <button key={f} type="button" onClick={() => setFrequency(f)}
                      className={cn('flex-1 py-3 rounded-2xl font-bold capitalize transition-all',
                        frequency === f ? 'bg-blood text-custard shadow-lg shadow-blood/20' : 'bg-sage/20 text-text-muted hover:bg-sage/35')}>
                      {f}
                    </button>
                  ))}
                </div>
              </div>
              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} type="submit"
                className="w-full py-4 bg-blood text-custard rounded-2xl font-extrabold shadow-lg shadow-blood/25 hover:bg-blood-light transition-colors flex items-center justify-center gap-2">
                <Plus size={20} strokeWidth={3} /> Create Habit
              </motion.button>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
