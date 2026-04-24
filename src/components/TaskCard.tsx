'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Check, Trash2, AlertCircle } from 'lucide-react';
import { Task } from '@/lib/types';
import { useData } from '@/lib/store';
import { cn } from '@/lib/utils';

export function TaskCard({ task, isPending }: { task: Task; isPending?: boolean }) {
  const { toggleTask, deleteTask } = useData();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className={cn(
        'group flex items-center gap-4 p-4 rounded-3xl border transition-all duration-300',
        task.completed
          ? 'bg-sage/10 border-sage/20'
          : isPending
          ? 'bg-red-500/5 border-red-500/20 hover:border-red-500/40'
          : 'bg-white/65 border-sage/20 hover:border-sage/40 shadow-soft hover:shadow-md'
      )}
      style={{ backdropFilter: 'blur(8px)' }}
    >
      {/* Check button */}
      <button
        onClick={() => toggleTask(task.id)}
        className={cn(
          'flex items-center justify-center w-9 h-9 rounded-2xl shrink-0 transition-all duration-300',
          task.completed
            ? 'bg-blood text-custard shadow-md shadow-blood/25 scale-105'
            : 'bg-sage/20 text-text-muted hover:bg-blood/10 hover:text-blood'
        )}
      >
        <motion.div
          animate={{ scale: task.completed ? 1 : 0 }}
          transition={{ type: 'spring', stiffness: 350, damping: 20 }}
          className="absolute"
        >
          <Check size={17} strokeWidth={3} />
        </motion.div>
        {!task.completed && <Check size={16} strokeWidth={2} className="opacity-40" />}
      </button>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <p className={cn(
          'font-semibold truncate transition-colors',
          task.completed ? 'line-through text-text-muted' : 'text-text-main group-hover:text-blood'
        )}>
          {task.title}
          {isPending && !task.completed && (
            <span className="ml-2 inline-flex items-center gap-1 text-[10px] bg-red-500/10 text-red-500 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
              <AlertCircle size={10} /> Pending
            </span>
          )}
        </p>
        {task.note && (
          <p className="text-xs text-text-muted mt-0.5 truncate">{task.note}</p>
        )}
      </div>

      {/* Delete */}
      <button
        onClick={() => deleteTask(task.id)}
        className="p-2 text-text-muted hover:text-accent-red hover:bg-accent-red/5 rounded-xl opacity-0 group-hover:opacity-100 transition-all"
      >
        <Trash2 size={16} />
      </button>
    </motion.div>
  );
}
