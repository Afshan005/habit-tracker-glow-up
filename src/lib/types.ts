export type Frequency = 'daily' | 'weekly';

/* ── User ───────────────────────────────────────── */
export interface User {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  onboardingCompleted: boolean;
  onboardingAnswers?: Record<string, string>;
  createdAt: string;
}

/* ── Habit ──────────────────────────────────────── */
export interface Habit {
  id: string;
  userId: string;
  name: string;
  icon: string;
  color: string;
  frequency: Frequency;
  completions: string[]; // YYYY-MM-DD
  streak: number;
  longestStreak: number;
  createdAt: string;
}

/* ── Task ───────────────────────────────────────── */
export interface Task {
  id: string;
  userId: string;
  title: string;
  note?: string;
  completed: boolean;
  completedAt?: string;
  createdAt: string;
}

/* ── Non-Negotiable ─────────────────────────────── */
export interface NonNegotiable {
  id: string;
  userId: string;
  name: string;
  icon: string;
  completions: string[]; // YYYY-MM-DD
  streak: number;
  longestStreak: number;
  createdAt: string;
}

/* ── Day Record (locked day) ────────────────────── */
export interface DayRecord {
  id: string;
  userId: string;
  date: string; // YYYY-MM-DD
  lockedAt: string;
  habitsCompleted: number;
  habitsTotal: number;
  tasksCompleted: number;
  tasksTotal: number;
  nonNegsCompleted: number;
  nonNegsTotal: number;
  motivationalMessage: string;
}
