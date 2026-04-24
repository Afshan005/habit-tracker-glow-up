'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Check, Flame } from 'lucide-react';
import { Habit } from '@/lib/types';
import { useData } from '@/lib/store';
import { todayStr, cn } from '@/lib/utils';
import confetti from 'canvas-confetti';

export function HabitCard({ habit, locked }: { habit: Habit; locked?: boolean }) {
  const { toggleHabit } = useData();
  const today = todayStr();
  const isCompleted = habit.completions.includes(today);

  const handleToggle = () => {
    if (locked) return;
    if (!isCompleted) {
      confetti({ particleCount: 80, spread: 60, origin: { y: 0.65 }, colors: [habit.color, '#5D0D18', '#9FB2AC', '#C8843A'] });
    }
    toggleHabit(habit.id, today);
  };

  return (
    <motion.div layout initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
      className={cn('group flex items-center gap-4 p-4 rounded-3xl border transition-all duration-300',
        isCompleted ? 'bg-sage/15 border-sage/30' : 'bg-white/65 border-sage/20 hover:border-sage/45 shadow-soft hover:shadow-md'
      )}
      style={{ backdropFilter: 'blur(8px)' }}>
      <div className="flex items-center justify-center w-12 h-12 rounded-2xl shrink-0 text-2xl"
        style={{ background: `${habit.color}20` }}>
        {habit.icon}
      </div>
      <div className="flex-1 min-w-0">
        <h3 className={cn('font-bold truncate transition-colors',
          isCompleted ? 'text-text-muted line-through' : 'text-text-main group-hover:text-blood')}>
          {habit.name}
        </h3>
        <div className="flex items-center gap-3 mt-0.5">
          <div className="flex items-center gap-1 text-accent-amber">
            <Flame size={13} fill="currentColor" />
            <span className="text-xs font-bold">{habit.streak} day</span>
          </div>
          <span className="text-[10px] text-text-muted font-semibold px-2 py-0.5 bg-sage/20 rounded-full uppercase tracking-wider">
            {habit.frequency}
          </span>
        </div>
      </div>
      <button onClick={handleToggle} disabled={locked}
        className={cn('relative flex items-center justify-center w-10 h-10 rounded-2xl transition-all duration-400',
          isCompleted ? 'bg-blood text-custard shadow-md shadow-blood/25 scale-105'
            : 'bg-sage/20 text-text-muted hover:bg-blood/10 hover:text-blood hover:scale-105 disabled:opacity-40'
        )}>
        <motion.div animate={{ scale: isCompleted ? 1 : 0 }} transition={{ type: 'spring', stiffness: 350, damping: 22 }} className="absolute">
          <Check size={18} strokeWidth={3} />
        </motion.div>
        {!isCompleted && <Check size={16} strokeWidth={2} className="opacity-40" />}
      </button>
    </motion.div>
  );
}
