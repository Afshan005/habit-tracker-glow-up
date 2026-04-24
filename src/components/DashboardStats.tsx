'use client';

import React from 'react';
import { useHabits } from '@/lib/store';
import { format } from 'date-fns';
import { Target, Zap, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

export function DashboardStats() {
  const { habits } = useHabits();
  const today = format(new Date(), 'yyyy-MM-dd');

  const completedToday = habits.filter(h => h.completions.includes(today)).length;
  const totalHabits = habits.length;
  const progress = totalHabits > 0 ? (completedToday / totalHabits) * 100 : 0;
  const bestStreak = habits.length > 0 ? Math.max(...habits.map(h => h.streak)) : 0;

  // Weekly completion rate
  const weeklyRate = (() => {
    if (habits.length === 0) return 0;
    let done = 0, total = 0;
    for (let i = 0; i < 7; i++) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = format(d, 'yyyy-MM-dd');
      habits.forEach(h => {
        total++;
        if (h.completions.includes(key)) done++;
      });
    }
    return total > 0 ? Math.round((done / total) * 100) : 0;
  })();

  const cards = [
    {
      icon: Target,
      label: "Today's Progress",
      value: `${completedToday}/${totalHabits}`,
      progress: true,
      progressVal: progress,
      iconBg: 'bg-blood/10',
      iconColor: 'text-blood',
      delay: 0,
    },
    {
      icon: Zap,
      label: 'Best Streak',
      value: `${bestStreak} days`,
      iconBg: 'bg-accent-amber/15',
      iconColor: 'text-accent-amber',
      delay: 0.08,
    },
    {
      icon: TrendingUp,
      label: '7-Day Rate',
      value: `${weeklyRate}%`,
      iconBg: 'bg-sage/30',
      iconColor: 'text-sage-dark',
      delay: 0.16,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
      {cards.map(({ icon: Icon, label, value, progress, progressVal, iconBg, iconColor, delay }) => (
        <motion.div
          key={label}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay }}
          className="p-5 rounded-3xl border border-sage/25 shadow-soft bg-white/60"
          style={{ backdropFilter: 'blur(10px)' }}
        >
          <div className="flex items-center gap-3 mb-3">
            <div className={`p-2.5 rounded-2xl ${iconBg} ${iconColor}`}>
              <Icon size={20} />
            </div>
            <p className="text-sm font-semibold text-text-muted">{label}</p>
          </div>
          <h4 className="text-2xl font-extrabold text-text-main">{value}</h4>
          {progress && (
            <div className="mt-3 w-full h-2.5 bg-sage/20 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progressVal}%` }}
                transition={{ duration: 1, ease: 'easeOut', delay: 0.3 }}
                className="h-full bg-blood rounded-full"
              />
            </div>
          )}
        </motion.div>
      ))}
    </div>
  );
}
