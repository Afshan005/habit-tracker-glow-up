import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function uid(): string {
  return Math.random().toString(36).substring(2, 11) + Date.now().toString(36);
}

export function simpleHash(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash;
  }
  return Math.abs(hash).toString(16);
}

export function todayStr(): string {
  return new Date().toISOString().slice(0, 10);
}

export const MOTIVATIONAL_MESSAGES = [
  "Incredible! You crushed it today! 🏆",
  "Another day, another victory. Keep glowing! ✨",
  "Consistency is your superpower. Well done! 💪",
  "You showed up. That's everything. 🌟",
  "Small steps, big dreams. You're on your way! 🚀",
  "Today was a win. Tomorrow will be even better! 🌱",
  "You didn't just finish the day — you owned it! 🔥",
];
