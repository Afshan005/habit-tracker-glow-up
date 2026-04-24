'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, CheckCircle2, X, ArrowLeft, Flag } from 'lucide-react';
import { useData } from '@/lib/store';
import { todayStr } from '@/lib/utils';
import confetti from 'canvas-confetti';

type Phase = 'warning' | 'confirm' | 'celebration';

interface FinishDayModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function FinishDayModal({ isOpen, onClose }: FinishDayModalProps) {
  const { nonNegs, habits, tasks, finishDay, dayRecords } = useData();
  const today = todayStr();

  const nonNegsTotal = nonNegs.length;
  const nonNegsDone = nonNegs.filter(n => n.completions.includes(today)).length;
  const allNonNegsDone = nonNegsTotal === 0 || nonNegsDone === nonNegsTotal;

  // Determine starting phase
  const [phase, setPhase] = useState<Phase>(allNonNegsDone ? 'confirm' : 'warning');
  const [message, setMessage] = useState('');

  // Reset phase whenever modal opens
  useEffect(() => {
    if (isOpen) {
      setPhase(allNonNegsDone ? 'confirm' : 'warning');
      setMessage('');
    }
  }, [isOpen, allNonNegsDone]);

  const handleFinish = () => {
    finishDay();
    const rec = [...dayRecords].reverse()[0];
    setMessage(rec?.motivationalMessage ?? "You crushed it today! 🏆");
    setPhase('celebration');
    // Celebration confetti burst
    setTimeout(() => {
      confetti({ particleCount: 160, spread: 90, origin: { y: 0.55 }, colors: ['#5D0D18', '#9FB2AC', '#C5D4D0', '#FFF9EB', '#C8843A'] });
    }, 200);
    setTimeout(() => {
      confetti({ particleCount: 80, spread: 120, origin: { y: 0.4 }, angle: 60, colors: ['#5D0D18', '#C8843A'] });
      confetti({ particleCount: 80, spread: 120, origin: { y: 0.4 }, angle: 120, colors: ['#9FB2AC', '#C5D4D0'] });
    }, 600);
  };

  const habitsDone = habits.filter(h => h.completions.includes(today)).length;
  const tasksDone = tasks.filter(t => t.completed).length;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={phase !== 'celebration' ? onClose : undefined}
            className="fixed inset-0 bg-text-main/30 backdrop-blur-md z-[60]" />

          {/* Modal */}
          <motion.div
            key={phase}
            initial={{ opacity: 0, scale: 0.88, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.88, y: 30 }}
            transition={{ type: 'spring', stiffness: 300, damping: 26 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-sm p-8 rounded-3xl shadow-2xl z-[70]"
            style={{ background: '#FFF9EB', border: phase === 'warning' ? '2px solid rgba(163,22,42,0.3)' : '1.5px solid rgba(159,178,172,0.3)' }}
          >
            {/* ── Warning phase ── */}
            {phase === 'warning' && (
              <div className="text-center">
                <div className="flex items-center justify-center w-16 h-16 rounded-3xl bg-blood/10 text-blood mx-auto mb-5">
                  <AlertTriangle size={32} />
                </div>
                <h2 className="text-xl font-extrabold text-text-main mb-3">Hold on! ⚡</h2>
                <p className="text-text-muted text-sm mb-2">You still have unfinished non-negotiables.</p>
                <div className="bg-blood/5 rounded-2xl px-4 py-3 mb-6">
                  <p className="text-blood font-bold text-sm">{nonNegsDone}/{nonNegsTotal} completed</p>
                  <p className="text-xs text-text-muted mt-0.5">{nonNegsTotal - nonNegsDone} item{nonNegsTotal - nonNegsDone !== 1 ? 's' : ''} remaining</p>
                </div>
                <div className="flex gap-3">
                  <button onClick={onClose}
                    className="flex-1 py-3 rounded-2xl font-bold bg-sage/20 text-text-muted hover:bg-sage/35 transition-colors flex items-center justify-center gap-2">
                    <ArrowLeft size={17} /> Go Back
                  </button>
                  <button onClick={() => setPhase('confirm')}
                    className="flex-1 py-3 rounded-2xl font-bold bg-blood/10 text-blood hover:bg-blood/20 transition-colors text-sm">
                    Continue Anyway
                  </button>
                </div>
              </div>
            )}

            {/* ── Confirm phase ── */}
            {phase === 'confirm' && (
              <div className="text-center">
                <button onClick={onClose} className="absolute top-5 right-5 p-2 text-text-muted hover:text-blood rounded-xl transition-colors">
                  <X size={18} />
                </button>
                <div className="flex items-center justify-center w-16 h-16 rounded-3xl bg-blood text-custard mx-auto mb-5 shadow-lg shadow-blood/25">
                  <Flag size={28} />
                </div>
                <h2 className="text-xl font-extrabold text-text-main mb-2">Finish the Day?</h2>
                <p className="text-text-muted text-sm mb-5">You won&apos;t be able to edit habits or non-negotiables after this.</p>

                {/* Quick summary */}
                <div className="grid grid-cols-3 gap-2 mb-6">
                  {[
                    { label: 'Non-Negs', val: `${nonNegsDone}/${nonNegsTotal}` },
                    { label: 'Habits', val: `${habitsDone}/${habits.length}` },
                    { label: 'Tasks', val: `${tasksDone}/${tasks.length}` },
                  ].map(({ label, val }) => (
                    <div key={label} className="bg-sage/15 rounded-2xl py-3 px-2 text-center">
                      <p className="text-sm font-extrabold text-text-main">{val}</p>
                      <p className="text-[10px] text-text-muted font-semibold">{label}</p>
                    </div>
                  ))}
                </div>

                <div className="flex gap-3">
                  <button onClick={onClose}
                    className="flex-1 py-3 rounded-2xl font-bold bg-sage/20 text-text-muted hover:bg-sage/35 transition-colors">
                    Cancel
                  </button>
                  <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} onClick={handleFinish}
                    className="flex-1 py-3 rounded-2xl font-extrabold bg-blood text-custard shadow-lg shadow-blood/25 hover:bg-blood-light transition-colors">
                    Finish Day ✓
                  </motion.button>
                </div>
              </div>
            )}

            {/* ── Celebration phase ── */}
            {phase === 'celebration' && (
              <div className="text-center">
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 14 }}
                  className="text-6xl mb-4">🏆</motion.div>
                <h2 className="text-2xl font-extrabold text-text-main mb-3">Day Complete!</h2>
                <p className="text-blood font-bold text-sm mb-6 leading-relaxed">{message}</p>

                {/* Summary */}
                <div className="grid grid-cols-3 gap-2 mb-6">
                  {[
                    { label: 'Non-Negs', val: `${nonNegsDone}/${nonNegsTotal}`, icon: '⚡' },
                    { label: 'Habits', val: `${habitsDone}/${habits.length}`, icon: '🔥' },
                    { label: 'Tasks', val: `${tasksDone}/${tasks.length}`, icon: '✅' },
                  ].map(({ label, val, icon }) => (
                    <div key={label} className="bg-blood/5 border border-blood/10 rounded-2xl py-3 px-2 text-center">
                      <p className="text-lg mb-0.5">{icon}</p>
                      <p className="text-sm font-extrabold text-blood">{val}</p>
                      <p className="text-[10px] text-text-muted font-semibold">{label}</p>
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-2 justify-center text-text-muted mb-6">
                  <CheckCircle2 size={16} className="text-blood" />
                  <span className="text-xs font-semibold">Day locked · See you tomorrow!</span>
                </div>

                <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} onClick={onClose}
                  className="w-full py-4 bg-blood text-custard rounded-2xl font-extrabold shadow-lg shadow-blood/25 hover:bg-blood-light transition-colors">
                  Close
                </motion.button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
