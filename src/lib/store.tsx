'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Habit, Task, NonNegotiable, DayRecord } from './types';
import { useAuth } from './auth';
import { uid, todayStr, MOTIVATIONAL_MESSAGES } from './utils';
import { differenceInDays, parseISO, startOfDay, subDays } from 'date-fns';

/* ── Context type ───────────────────────────────── */
interface DataContextType {
  // Habits
  habits: Habit[];
  addHabit: (data: Pick<Habit, 'name' | 'icon' | 'color' | 'frequency'>) => void;
  toggleHabit: (id: string, date: string) => void;
  deleteHabit: (id: string) => void;
  updateHabit: (id: string, updates: Partial<Habit>) => void;

  // Tasks
  tasks: Task[];
  addTask: (data: Pick<Task, 'title' | 'note'>) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;

  // Non-Negotiables
  nonNegs: NonNegotiable[];
  addNonNeg: (data: Pick<NonNegotiable, 'name' | 'icon'>) => void;
  toggleNonNeg: (id: string, date: string) => void;
  deleteNonNeg: (id: string) => void;

  // Day Records
  dayRecords: DayRecord[];
  finishDay: () => void;
  isDayLocked: boolean;

  // Onboarding
  saveOnboarding: (answers: Record<string, string>) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

/* ── Streak calculation ─────────────────────────── */
function calcStreak(completions: string[]): number {
  if (!completions.length) return 0;
  const sorted = [...completions]
    .map(d => startOfDay(parseISO(d)))
    .sort((a, b) => b.getTime() - a.getTime());
  const today = startOfDay(new Date());
  const diff = differenceInDays(today, sorted[0]);
  if (diff > 1) return 0;
  let streak = 0;
  for (let i = 0; i < sorted.length; i++) {
    const expected = startOfDay(subDays(sorted[0], i));
    if (sorted[i].getTime() === expected.getTime()) streak++;
    else break;
  }
  return streak;
}

/* ── Provider ───────────────────────────────────── */
export function DataProvider({ children }: { children: React.ReactNode }) {
  const { user, updateUser } = useAuth();
  const [habits, setHabits] = useState<Habit[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [nonNegs, setNonNegs] = useState<NonNegotiable[]>([]);
  const [dayRecords, setDayRecords] = useState<DayRecord[]>([]);
  const [loaded, setLoaded] = useState(false);

  const key = (type: string) => `glowup-${type}-${user?.id ?? 'anon'}`;

  // Load from localStorage when user changes
  useEffect(() => {
    if (!user) { setHabits([]); setTasks([]); setNonNegs([]); setDayRecords([]); setLoaded(false); return; }
    try { setHabits(JSON.parse(localStorage.getItem(key('habits')) || '[]')); } catch { setHabits([]); }
    try { setTasks(JSON.parse(localStorage.getItem(key('tasks')) || '[]')); } catch { setTasks([]); }
    try { setNonNegs(JSON.parse(localStorage.getItem(key('nonneg')) || '[]')); } catch { setNonNegs([]); }
    try { setDayRecords(JSON.parse(localStorage.getItem(key('dayrecords')) || '[]')); } catch { setDayRecords([]); }
    setLoaded(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id]);

  // Persist
  useEffect(() => { if (loaded && user) localStorage.setItem(key('habits'), JSON.stringify(habits)); }, [habits, loaded]);
  useEffect(() => { if (loaded && user) localStorage.setItem(key('tasks'), JSON.stringify(tasks)); }, [tasks, loaded]);
  useEffect(() => { if (loaded && user) localStorage.setItem(key('nonneg'), JSON.stringify(nonNegs)); }, [nonNegs, loaded]);
  useEffect(() => { if (loaded && user) localStorage.setItem(key('dayrecords'), JSON.stringify(dayRecords)); }, [dayRecords, loaded]);

  /* ── Is today locked? ── */
  const today = todayStr();
  const isDayLocked = dayRecords.some(r => r.date === today);

  /* ── Habits ── */
  const addHabit = useCallback((data: Pick<Habit, 'name' | 'icon' | 'color' | 'frequency'>) => {
    if (!user) return;
    setHabits(prev => [...prev, { ...data, id: uid(), userId: user.id, completions: [], streak: 0, longestStreak: 0, createdAt: new Date().toISOString() }]);
  }, [user]);

  const toggleHabit = useCallback((id: string, date: string) => {
    setHabits(prev => prev.map(h => {
      if (h.id !== id) return h;
      const completions = h.completions.includes(date) ? h.completions.filter(d => d !== date) : [...h.completions, date];
      const streak = calcStreak(completions);
      return { ...h, completions, streak, longestStreak: Math.max(h.longestStreak, streak) };
    }));
  }, []);

  const deleteHabit = useCallback((id: string) => setHabits(prev => prev.filter(h => h.id !== id)), []);
  const updateHabit = useCallback((id: string, updates: Partial<Habit>) => setHabits(prev => prev.map(h => h.id === id ? { ...h, ...updates } : h)), []);

  /* ── Tasks ── */
  const addTask = useCallback((data: Pick<Task, 'title' | 'note'>) => {
    if (!user) return;
    setTasks(prev => [...prev, { ...data, id: uid(), userId: user.id, completed: false, createdAt: new Date().toISOString() }]);
  }, [user]);

  const toggleTask = useCallback((id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed, completedAt: !t.completed ? new Date().toISOString() : undefined } : t));
  }, []);

  const deleteTask = useCallback((id: string) => setTasks(prev => prev.filter(t => t.id !== id)), []);
  const updateTask = useCallback((id: string, updates: Partial<Task>) => setTasks(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t)), []);

  /* ── Non-Negotiables ── */
  const addNonNeg = useCallback((data: Pick<NonNegotiable, 'name' | 'icon'>) => {
    if (!user) return;
    setNonNegs(prev => [...prev, { ...data, id: uid(), userId: user.id, completions: [], streak: 0, longestStreak: 0, createdAt: new Date().toISOString() }]);
  }, [user]);

  const toggleNonNeg = useCallback((id: string, date: string) => {
    setNonNegs(prev => prev.map(n => {
      if (n.id !== id) return n;
      const completions = n.completions.includes(date) ? n.completions.filter(d => d !== date) : [...n.completions, date];
      const streak = calcStreak(completions);
      return { ...n, completions, streak, longestStreak: Math.max(n.longestStreak, streak) };
    }));
  }, []);

  const deleteNonNeg = useCallback((id: string) => setNonNegs(prev => prev.filter(n => n.id !== id)), []);

  /* ── Finish Day ── */
  const finishDay = useCallback(() => {
    if (!user) return;
    const completedNonNegs = nonNegs.filter(n => n.completions.includes(today)).length;
    const completedHabits = habits.filter(h => h.completions.includes(today)).length;
    const completedTasks = tasks.filter(t => t.completed).length;
    const msg = MOTIVATIONAL_MESSAGES[Math.floor(Math.random() * MOTIVATIONAL_MESSAGES.length)];
    const record: DayRecord = {
      id: uid(), userId: user.id, date: today, lockedAt: new Date().toISOString(),
      habitsCompleted: completedHabits, habitsTotal: habits.length,
      tasksCompleted: completedTasks, tasksTotal: tasks.length,
      nonNegsCompleted: completedNonNegs, nonNegsTotal: nonNegs.length,
      motivationalMessage: msg,
    };
    setDayRecords(prev => [...prev, record]);
  }, [user, habits, tasks, nonNegs, today]);

  /* ── Onboarding ── */
  const saveOnboarding = useCallback((answers: Record<string, string>) => {
    updateUser({ onboardingCompleted: true, onboardingAnswers: answers });
  }, [updateUser]);

  return (
    <DataContext.Provider value={{
      habits, addHabit, toggleHabit, deleteHabit, updateHabit,
      tasks, addTask, toggleTask, deleteTask, updateTask,
      nonNegs, addNonNeg, toggleNonNeg, deleteNonNeg,
      dayRecords, finishDay, isDayLocked,
      saveOnboarding,
    }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used inside DataProvider');
  return ctx;
}

// Backward compat alias for HabitProvider usage
export { DataProvider as HabitProvider };
export function useHabits() {
  const { habits, addHabit, toggleHabit, deleteHabit, updateHabit } = useData();
  return { habits, addHabit, toggleHabit, deleteHabit, updateHabit };
}
