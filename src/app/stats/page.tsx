'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useData } from '@/lib/store';
import { useAuth } from '@/lib/auth';
import { Navigation } from '@/components/Navigation';
import { Activity, Flame, CheckCircle2, AlertCircle, BarChart3, TrendingUp } from 'lucide-react';
import { format, subDays, startOfDay, isSameDay } from 'date-fns';

export default function StatsPage() {
  const { user } = useAuth();
  const { habits, tasks, dayRecords, nonNegs } = useData();

  if (!user) return null;

  // Last 7 days data for charts
  const last7Days = Array.from({ length: 7 }).map((_, i) => subDays(new Date(), 6 - i));
  
  const completionData = last7Days.map(date => {
    const dateStr = format(date, 'yyyy-MM-dd');
    const record = dayRecords.find(r => r.date === dateStr);
    
    if (record) {
      const total = record.habitsTotal + record.tasksTotal + record.nonNegsTotal;
      const completed = record.habitsCompleted + record.tasksCompleted + record.nonNegsCompleted;
      return { date: dateStr, percentage: total > 0 ? (completed / total) * 100 : 0 };
    }
    
    // Fallback if day not locked but has completions
    const habitsCompleted = habits.filter(h => h.completions.includes(dateStr)).length;
    const nonNegsCompleted = nonNegs.filter(n => n.completions.includes(dateStr)).length;
    // (Tasks are only current day in this simple model, but we could extend it)
    const total = habits.length + nonNegs.length;
    const completed = habitsCompleted + nonNegsCompleted;
    return { date: dateStr, percentage: total > 0 ? (completed / total) * 100 : 0 };
  });

  const maxPercentage = Math.max(...completionData.map(d => d.percentage), 1);

  return (
    <main className="min-h-screen bg-custard text-text-main pb-20">
      <Navigation />
      
      <div className="max-w-6xl mx-auto px-4 pt-24 space-y-8">
        <header className="space-y-2">
          <h1 className="text-4xl font-extrabold text-blood tracking-tight">Your Analytics</h1>
          <p className="text-text-muted font-medium">Track your progress and stay consistent.</p>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard 
            title="Avg. Completion" 
            value={`${Math.round(completionData.reduce((a, b) => a + b.percentage, 0) / 7)}%`}
            icon={<Activity className="text-blue-500" />}
            trend="+12% from last week"
          />
          <StatCard 
            title="Best Streak" 
            value={`${Math.max(...habits.map(h => h.longestStreak), 0)} Days`}
            icon={<Flame className="text-orange-500" />}
            trend="Current streak is hot! 🔥"
          />
          <StatCard 
            title="Total Habits" 
            value={habits.length.toString()}
            icon={<CheckCircle2 className="text-emerald-500" />}
            trend="Keep it manageable"
          />
          <StatCard 
            title="Day Records" 
            value={dayRecords.length.toString()}
            icon={<TrendingUp className="text-purple-500" />}
            trend="History of success"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Daily Progress Chart */}
          <section className="bg-white/60 backdrop-blur-md border border-sage/30 rounded-3xl p-8 space-y-6 shadow-soft">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-blood flex items-center gap-2">
                <BarChart3 size={20} className="text-blood" />
                Daily Completion %
              </h3>
              <span className="text-xs text-text-muted font-bold uppercase tracking-wider">Last 7 Days</span>
            </div>
            
            <div className="h-64 flex items-end justify-between gap-2 pt-4">
              {completionData.map((d, i) => (
                <div key={d.date} className="flex-1 flex flex-col items-center gap-3 group">
                  <div className="w-full relative flex flex-col justify-end h-full">
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${(d.percentage / maxPercentage) * 100}%` }}
                      transition={{ delay: i * 0.1, duration: 1, ease: "circOut" }}
                      className="w-full bg-gradient-to-t from-blood to-blood-light rounded-t-lg group-hover:from-blood-light group-hover:to-brand-light transition-colors relative"
                    >
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-blood text-white text-[10px] py-1 px-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity font-bold shadow-lg">
                        {Math.round(d.percentage)}%
                      </div>
                    </motion.div>
                  </div>
                  <span className="text-[10px] text-slate-500 uppercase tracking-tighter">
                    {format(parseISO(d.date), 'EEE')}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Performance Summary */}
          <section className="bg-white/60 backdrop-blur-md border border-sage/30 rounded-3xl p-8 space-y-6 shadow-soft">
            <h3 className="text-lg font-bold text-blood">Habit Streak Tracking</h3>
            <div className="space-y-4">
              {habits.slice(0, 5).map((habit) => (
                <div key={habit.id} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-text-main font-bold">{habit.name}</span>
                    <span className="text-blood font-extrabold">{habit.streak} day streak</span>
                  </div>
                  <div className="h-3 w-full bg-sage/20 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min((habit.streak / 30) * 100, 100)}%` }}
                      className="h-full bg-blood"
                    />
                  </div>
                </div>
              ))}
              {habits.length === 0 && (
                <p className="text-center text-slate-500 py-10 italic">No habits added yet.</p>
              )}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

function StatCard({ title, value, icon, trend }: { title: string, value: string, icon: React.ReactNode, trend: string }) {
  return (
    <div className="bg-white/60 backdrop-blur-md border border-sage/30 rounded-3xl p-6 space-y-4 hover:shadow-xl transition-all group shadow-soft">
      <div className="flex items-center justify-between">
        <div className="p-3 bg-sage/20 rounded-2xl group-hover:bg-sage/30 transition-colors">
          {icon}
        </div>
      </div>
      <div>
        <p className="text-text-muted text-xs font-bold uppercase tracking-wider">{title}</p>
        <h4 className="text-3xl font-black text-blood mt-1">{value}</h4>
      </div>
      <p className="text-[11px] text-blood font-bold bg-blood/5 px-2 py-1 rounded-lg w-fit">{trend}</p>
    </div>
  );
}

function parseISO(dateStr: string) {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, m - 1, d);
}
