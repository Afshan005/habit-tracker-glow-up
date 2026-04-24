'use client';

import React from 'react';
import { HabitCard } from './HabitCard';
import { useData } from '@/lib/store';
import { AnimatePresence } from 'framer-motion';

export function HabitList({ locked }: { locked?: boolean }) {
  const { habits } = useData();
  if (habits.length === 0) return null;
  return (
    <div className="space-y-3">
      <AnimatePresence mode="popLayout">
        {habits.map(habit => <HabitCard key={habit.id} habit={habit} locked={locked} />)}
      </AnimatePresence>
    </div>
  );
}
