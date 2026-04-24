'use client';

import React, { useState } from 'react';
import { useData } from '@/lib/store';
import { AuthGuard } from '@/components/AuthGuard';
import { AddHabitModal } from '@/components/AddHabitModal';
import { AddNonNegModal } from '@/components/AddNonNegModal';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, BookOpen, Trash2, Flame } from 'lucide-react';

export default function HabitsPage() {
  return <AuthGuard><HabitsContent /></AuthGuard>;
}

function HabitsContent() {
  const { habits, deleteHabit, nonNegs, deleteNonNeg } = useData();
  const [showHabitModal, setShowHabitModal] = useState(false);
  const [showNonNegModal, setShowNonNegModal] = useState(false);
  const [tab, setTab] = useState<'habits' | 'nonneg'>('habits');

  return (
    <>
      <div className="blob-bg" aria-hidden="true" />
      <div className="relative z-10 max-w-2xl mx-auto px-5 pt-10">
        <header className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-center gap-2 text-blood font-bold mb-1">
              <BookOpen size={14} />
              <span className="text-xs uppercase tracking-widest">My Collection</span>
            </div>
            <h1 className="text-3xl font-extrabold text-text-main">Manage Habits</h1>
          </div>
          <motion.button whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.94 }}
            onClick={() => tab === 'habits' ? setShowHabitModal(true) : setShowNonNegModal(true)}
            className="p-4 bg-blood text-custard rounded-3xl shadow-lg shadow-blood/25 hover:bg-blood-light transition-colors">
            <Plus size={22} strokeWidth={3} />
          </motion.button>
        </header>

        {/* Tab switcher */}
        <div className="flex gap-2 mb-6">
          {([['habits', '🔥 Habits'], ['nonneg', '⚡ Non-Negotiables']] as const).map(([key, label]) => (
            <button key={key} onClick={() => setTab(key as 'habits' | 'nonneg')}
              className={`px-4 py-2.5 rounded-2xl text-sm font-bold transition-all ${
                tab === key ? 'bg-blood text-custard shadow shadow-blood/20' : 'bg-sage/20 text-text-muted hover:bg-sage/35'
              }`}>
              {label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {tab === 'habits' ? (
            <motion.div key="habits" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }}
              className="space-y-3">
              {habits.map(h => (
                <div key={h.id} className="flex items-center gap-4 p-5 rounded-3xl border border-sage/25 bg-white/60 shadow-soft"
                  style={{ backdropFilter: 'blur(8px)' }}>
                  <div className="w-12 h-12 flex items-center justify-center text-2xl rounded-2xl shrink-0" style={{ background: `${h.color}20` }}>
                    {h.icon}
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-text-main">{h.name}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs text-text-muted capitalize">{h.frequency}</span>
                      <div className="flex items-center gap-1 text-accent-amber">
                        <Flame size={11} fill="currentColor" />
                        <span className="text-xs font-bold">{h.streak}</span>
                      </div>
                    </div>
                  </div>
                  <button onClick={() => deleteHabit(h.id)}
                    className="p-2.5 text-text-muted hover:text-accent-red hover:bg-accent-red/5 rounded-2xl transition-all">
                    <Trash2 size={17} />
                  </button>
                </div>
              ))}
              {habits.length === 0 && <EmptyCard emoji="🌱" msg="No habits yet. Hit + to add one!" />}
            </motion.div>
          ) : (
            <motion.div key="nonneg" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }}
              className="space-y-3">
              {nonNegs.map(n => (
                <div key={n.id} className="flex items-center gap-4 p-5 rounded-3xl border-2 border-blood/15 bg-white/60 shadow-soft"
                  style={{ backdropFilter: 'blur(8px)' }}>
                  <div className="w-12 h-12 flex items-center justify-center text-2xl rounded-2xl shrink-0 bg-blood/8">{n.icon}</div>
                  <div className="flex-1">
                    <p className="font-bold text-text-main">{n.name}</p>
                    <div className="flex items-center gap-1 text-accent-amber mt-0.5">
                      <Flame size={11} fill="currentColor" />
                      <span className="text-xs font-bold">{n.streak} day streak</span>
                    </div>
                  </div>
                  <button onClick={() => deleteNonNeg(n.id)}
                    className="p-2.5 text-text-muted hover:text-accent-red hover:bg-accent-red/5 rounded-2xl transition-all">
                    <Trash2 size={17} />
                  </button>
                </div>
              ))}
              {nonNegs.length === 0 && <EmptyCard emoji="⚡" msg="No non-negotiables yet. Add your must-dos!" />}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AddHabitModal isOpen={showHabitModal} onClose={() => setShowHabitModal(false)} />
      <AddNonNegModal isOpen={showNonNegModal} onClose={() => setShowNonNegModal(false)} />
    </>
  );
}

function EmptyCard({ emoji, msg }: { emoji: string; msg: string }) {
  return (
    <div className="text-center py-14 rounded-3xl border-2 border-dashed border-sage/35 bg-white/30">
      <div className="text-3xl mb-2">{emoji}</div>
      <p className="text-text-muted text-sm font-medium">{msg}</p>
    </div>
  );
}
