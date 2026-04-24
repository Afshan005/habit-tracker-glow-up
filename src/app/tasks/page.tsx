'use client';

import React, { useState } from 'react';
import { useData } from '@/lib/store';
import { AuthGuard } from '@/components/AuthGuard';
import { TaskCard } from '@/components/TaskCard';
import { AddTaskModal } from '@/components/AddTaskModal';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, CheckSquare } from 'lucide-react';

export default function TasksPage() {
  return <AuthGuard><TasksContent /></AuthGuard>;
}

function TasksContent() {
  const { tasks } = useData();
  const [showModal, setShowModal] = useState(false);
  const [filter, setFilter] = useState<'all' | 'active' | 'done'>('all');

  const filtered = tasks.filter(t =>
    filter === 'all' ? true : filter === 'done' ? t.completed : !t.completed
  );
  const doneCount = tasks.filter(t => t.completed).length;

  return (
    <>
      <div className="blob-bg" aria-hidden="true" />
      <div className="relative z-10 max-w-2xl mx-auto px-5 pt-10">
        <header className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-center gap-2 text-blood font-bold mb-1">
              <CheckSquare size={14} />
              <span className="text-xs uppercase tracking-widest">To-Do List</span>
            </div>
            <h1 className="text-3xl font-extrabold text-text-main">
              Tasks <span className="text-blood">({doneCount}/{tasks.length})</span>
            </h1>
          </div>
          <motion.button whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.94 }}
            onClick={() => setShowModal(true)}
            className="p-4 bg-blood text-custard rounded-3xl shadow-lg shadow-blood/25 hover:bg-blood-light transition-colors">
            <Plus size={22} strokeWidth={3} />
          </motion.button>
        </header>

        {/* Filter tabs */}
        <div className="flex gap-2 mb-6">
          {(['all', 'active', 'done'] as const).map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-2xl text-sm font-bold capitalize transition-all ${
                filter === f ? 'bg-blood text-custard shadow shadow-blood/20' : 'bg-sage/20 text-text-muted hover:bg-sage/35'
              }`}>
              {f}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          <AnimatePresence mode="popLayout">
            {filtered.map(task => <TaskCard key={task.id} task={task} />)}
          </AnimatePresence>
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 rounded-3xl border-2 border-dashed border-sage/35 bg-white/30">
            <div className="text-4xl mb-3">✅</div>
            <p className="text-text-muted font-medium text-sm">
              {filter === 'done' ? 'No completed tasks yet.' : 'No tasks here. Add one!'}
            </p>
          </div>
        )}
      </div>
      <AddTaskModal isOpen={showModal} onClose={() => setShowModal(false)} />
    </>
  );
}
