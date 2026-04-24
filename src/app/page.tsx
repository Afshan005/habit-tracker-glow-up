'use client';

import React, { useState } from 'react';
import { useAuth } from '@/lib/auth';
import { useData } from '@/lib/store';
import { AuthGuard } from '@/components/AuthGuard';
import { NonNegotiableCard } from '@/components/NonNegotiableCard';
import { HabitCard } from '@/components/HabitCard';
import { AddNonNegModal } from '@/components/AddNonNegModal';
import { AddHabitModal } from '@/components/AddHabitModal';
import { FinishDayModal } from '@/components/FinishDayModal';
import { motion } from 'framer-motion';
import { Plus, Flag, Sparkles, Lock, LayoutGrid, CheckSquare, AlertCircle } from 'lucide-react';
import { todayStr } from '@/lib/utils';
import { format, isToday, parseISO, differenceInHours } from 'date-fns';
import { OnboardingModal } from '@/components/OnboardingModal';
import { MotivationalCard } from '@/components/MotivationalCard';
import { TaskCard } from '@/components/TaskCard';
import { AddTaskModal } from '@/components/AddTaskModal';

export default function TodayPage() {
  return <AuthGuard><TodayContent /></AuthGuard>;
}

function TodayContent() {
  const { user } = useAuth();
  const { habits, nonNegs, tasks, isDayLocked } = useData();
  const [showNonNegModal, setShowNonNegModal] = useState(false);
  const [showHabitModal, setShowHabitModal] = useState(false);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [showFinishModal, setShowFinishModal] = useState(false);

  const today = todayStr();
  const firstName = user?.name.split(' ')[0] ?? 'Friend';

  // Task Filtering Logic
  const activeTasks = tasks.filter(t => {
    const isCreatedToday = isToday(parseISO(t.createdAt));
    if (t.completed) {
      if (!t.completedAt) return false;
      const hoursSinceCompletion = differenceInHours(new Date(), parseISO(t.completedAt));
      return hoursSinceCompletion < 24;
    }
    return isCreatedToday;
  });

  const pendingTasks = tasks.filter(t => {
    const isCreatedToday = isToday(parseISO(t.createdAt));
    return !t.completed && !isCreatedToday;
  });

  const habitsDone = habits.filter(h => h.completions.includes(today)).length;
  const tasksDone = activeTasks.filter(t => t.completed).length;
  const nonNegsDone = nonNegs.filter(n => n.completions.includes(today)).length;

  const totalItems = nonNegs.length + habits.length + activeTasks.length;
  const totalDone = nonNegsDone + habitsDone + tasksDone;
  const overallPct = totalItems > 0 ? Math.round((totalDone / totalItems) * 100) : 0;

  return (
    <>
      <div className="blob-bg" aria-hidden="true" />

      <div className="relative z-10 max-w-2xl mx-auto px-5 pt-10 pb-32">
        {!user?.onboardingCompleted && <OnboardingModal />}

        {/* Header */}
        <header className="flex items-start justify-between mb-8">
          <div>
            <div className="flex items-center gap-2 text-blood font-bold mb-1">
              <Sparkles size={14} />
              <span className="text-xs uppercase tracking-widest">{format(new Date(), 'EEEE, MMM d')}</span>
            </div>
            <h1 className="text-4xl font-extrabold text-text-main tracking-tight">
              Hello, <span className="text-blood">{firstName}!</span>
            </h1>
          </div>
          <div className="flex items-center gap-3">
            {isDayLocked ? (
              <div className="flex items-center gap-2 px-4 py-2 bg-sage/20 rounded-2xl text-text-muted text-sm font-bold">
                <Lock size={15} /> Day Locked
              </div>
            ) : (
              <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.95 }}
                onClick={() => setShowFinishModal(true)}
                className="flex items-center gap-2 px-6 py-3 bg-blood text-white rounded-2xl font-bold shadow-lg shadow-blood/25 hover:bg-blood-light transition-colors">
                <Flag size={18} /> Finish Day
              </motion.button>
            )}
          </div>
        </header>

        {/* Motivational Section */}
        <div className="mb-10">
          <MotivationalCard />
        </div>

        {/* Overall progress bar */}
        <div className="bg-white/65 backdrop-blur-sm rounded-3xl border border-sage/20 shadow-soft p-6 mb-10">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <LayoutGrid size={18} className="text-blood" />
              <span className="text-base font-bold text-text-main">Today&apos;s Focus</span>
            </div>
            <span className="text-lg font-extrabold text-blood">{overallPct}%</span>
          </div>
          <div className="w-full h-4 bg-sage/20 rounded-full overflow-hidden">
            <motion.div initial={{ width: 0 }} animate={{ width: `${overallPct}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="h-full bg-blood rounded-full shadow-[0_0_15px_rgba(93,13,24,0.3)]" />
          </div>
          <div className="grid grid-cols-3 gap-4 mt-6">
            <ProgressStat label="Non-Negs" done={nonNegsDone} total={nonNegs.length} color="text-orange-500" />
            <ProgressStat label="Habits" done={habitsDone} total={habits.length} color="text-blood" />
            <ProgressStat label="Tasks" done={tasksDone} total={activeTasks.length} color="text-emerald-500" />
          </div>
        </div>

        {/* ── Pending Warning List ── */}
        {pendingTasks.length > 0 && (
          <Section
            title="Pending Warning List"
            badge={pendingTasks.length.toString()}
            badgeColor="warn"
            emoji="⚠️"
          >
            <div className="space-y-3">
              {pendingTasks.map(t => <TaskCard key={t.id} task={t} isPending />)}
            </div>
          </Section>
        )}

        {/* ── Non-Negotiables ── */}
        <Section
          title="Daily Non-Negotiables"
          badge={`${nonNegsDone}/${nonNegs.length}`}
          badgeColor={nonNegsDone === nonNegs.length && nonNegs.length > 0 ? 'success' : 'warn'}
          emoji="⚡"
          onAdd={isDayLocked ? undefined : () => setShowNonNegModal(true)}
          locked={isDayLocked}
        >
          {nonNegs.length === 0 ? (
            <EmptyState
              emoji="⚡" message="No must-dos yet. Add your non-negotiables!"
              onAdd={isDayLocked ? undefined : () => setShowNonNegModal(true)}
            />
          ) : (
            <div className="space-y-3">
              {nonNegs.map(n => <NonNegotiableCard key={n.id} item={n} locked={isDayLocked} />)}
            </div>
          )}
        </Section>

        {/* ── Tasks ── */}
        <Section 
          title="Daily Tasks" 
          badge={`${tasksDone}/${activeTasks.length}`}
          emoji="✅" 
          onAdd={isDayLocked ? undefined : () => setShowTaskModal(true)} 
          locked={isDayLocked}
        >
          {activeTasks.length === 0 ? (
            <EmptyState emoji="📝" message="No tasks for today. Planning pays off!"
              onAdd={isDayLocked ? undefined : () => setShowTaskModal(true)} />
          ) : (
            <div className="space-y-3">
              {activeTasks.map(t => <TaskCard key={t.id} task={t} />)}
            </div>
          )}
        </Section>

        {/* ── Habits ── */}
        <Section title="Active Habits" badge={`${habitsDone}/${habits.length}`}
          emoji="🔥" onAdd={isDayLocked ? undefined : () => setShowHabitModal(true)} locked={isDayLocked}>
          {habits.length === 0 ? (
            <EmptyState emoji="🌱" message="No habits yet. Start building one!"
              onAdd={isDayLocked ? undefined : () => setShowHabitModal(true)} />
          ) : (
            <div className="space-y-3">
              {habits.map(h => <HabitCard key={h.id} habit={h} locked={isDayLocked} />)}
            </div>
          )}
        </Section>
      </div>

      <AddNonNegModal isOpen={showNonNegModal} onClose={() => setShowNonNegModal(false)} />
      <AddHabitModal isOpen={showHabitModal} onClose={() => setShowHabitModal(false)} />
      <AddTaskModal isOpen={showTaskModal} onClose={() => setShowTaskModal(false)} />
      <FinishDayModal isOpen={showFinishModal} onClose={() => setShowFinishModal(false)} />
    </>
  );
}

function ProgressStat({ label, done, total, color }: { label: string; done: number; total: number; color: string }) {
  return (
    <div className="bg-slate-50/50 p-3 rounded-2xl border border-slate-100 flex flex-col items-center">
      <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold mb-1">{label}</span>
      <span className={`text-sm font-black ${color}`}>{done}/{total}</span>
    </div>
  );
}

/* ── Helpers ── */
function Section({ title, badge, badgeColor = 'default', emoji, onAdd, children, locked }: {
  title: string; badge: string; badgeColor?: 'default' | 'warn' | 'success';
  emoji: string; onAdd?: () => void; children: React.ReactNode; locked?: boolean;
}) {
  const badgeClass = badgeColor === 'success' ? 'bg-blood/10 text-blood' : badgeColor === 'warn' ? 'bg-accent-amber/15 text-accent-amber' : 'bg-sage/20 text-text-muted';
  return (
    <section className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="text-lg">{emoji}</span>
          <h2 className="font-extrabold text-text-main text-base">{title}</h2>
          <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${badgeClass}`}>{badge}</span>
        </div>
        {onAdd && !locked && (
          <motion.button whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }} onClick={onAdd}
            className="p-2 bg-blood text-custard rounded-2xl shadow shadow-blood/20 hover:bg-blood-light transition-colors">
            <Plus size={18} strokeWidth={2.5} />
          </motion.button>
        )}
      </div>
      {children}
    </section>
  );
}

function EmptyState({ emoji, message, onAdd }: { emoji: string; message: string; onAdd?: () => void }) {
  return (
    <div className="flex flex-col items-center py-10 rounded-3xl border-2 border-dashed border-sage/35 bg-white/30 text-center">
      <div className="text-3xl mb-3 animate-float">{emoji}</div>
      <p className="text-text-muted text-sm font-medium mb-4">{message}</p>
      {onAdd && (
        <button onClick={onAdd}
          className="px-6 py-2.5 bg-blood text-custard rounded-2xl text-sm font-bold shadow shadow-blood/15 hover:bg-blood-light transition-colors">
          Add one
        </button>
      )}
    </div>
  );
}
