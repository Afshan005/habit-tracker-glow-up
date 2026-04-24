'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Check, Flame, Trash2, AlertTriangle } from 'lucide-react';
import { NonNegotiable } from '@/lib/types';
import { useData } from '@/lib/store';
import { todayStr, cn } from '@/lib/utils';
import confetti from 'canvas-confetti';

export function NonNegotiableCard({ item, locked }: { item: NonNegotiable; locked: boolean }) {
  const { toggleNonNeg } = useData();
  const today = todayStr();
  const done = item.completions.includes(today);

  const handleToggle = () => {
    if (locked) return;
    if (!done) {
      confetti({ particleCount: 60, spread: 50, origin: { y: 0.75 }, colors: ['#5D0D18', '#9FB2AC', '#C8843A'] });
    }
    toggleNonNeg(item.id, today);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        'flex items-center gap-4 p-4 rounded-3xl border-2 transition-all duration-300',
        done
          ? 'bg-blood/5 border-blood/20'
          : 'bg-white/80 border-blood/30 shadow-md shadow-blood/5'
      )}
    >
      {/* Warning icon if not done */}
      {!done && (
        <div className="shrink-0 text-blood/60">
          <AlertTriangle size={15} />
        </div>
      )}

      {/* Emoji */}
      <div className={cn(
        'flex items-center justify-center w-10 h-10 rounded-2xl text-xl shrink-0',
        done ? 'bg-blood/10' : 'bg-blood/8'
      )}>
        {item.icon}
      </div>

      <div className="flex-1 min-w-0">
        <p className={cn(
          'font-bold truncate',
          done ? 'text-text-muted line-through' : 'text-text-main'
        )}>
          {item.name}
        </p>
        <div className="flex items-center gap-1 text-accent-amber mt-0.5">
          <Flame size={12} fill="currentColor" />
          <span className="text-xs font-bold">{item.streak} day streak</span>
        </div>
      </div>

      {/* Check button */}
      <button
        onClick={handleToggle}
        disabled={locked}
        className={cn(
          'relative flex items-center justify-center w-10 h-10 rounded-2xl transition-all duration-300',
          done
            ? 'bg-blood text-custard shadow-md shadow-blood/30 scale-105'
            : 'bg-blood/10 text-blood hover:bg-blood hover:text-custard hover:scale-105'
        )}
      >
        <motion.div
          animate={{ scale: done ? 1 : 0 }}
          transition={{ type: 'spring', stiffness: 350, damping: 20 }}
          className="absolute"
        >
          <Check size={18} strokeWidth={3} />
        </motion.div>
        {!done && <Check size={16} strokeWidth={2} className="opacity-60" />}
      </button>
    </motion.div>
  );
}
