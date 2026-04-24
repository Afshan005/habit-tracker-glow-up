'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote } from 'lucide-react';

const MOTIVATIONAL_QUOTES = [
  { text: "Small steps every day lead to big results.", author: "Consistency" },
  { text: "Consistency beats motivation.", author: "Discipline" },
  { text: "Your future is created by what you do today, not tomorrow.", author: "Action" },
  { text: "The secret of getting ahead is getting started.", author: "Progress" },
  { text: "Don't stop when you're tired. Stop when you're done.", author: "Endurance" },
  { text: "Success is the sum of small efforts, repeated day in and day out.", author: "Success" },
];

export function MotivationalCard() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % MOTIVATIONAL_QUOTES.length);
    }, 5 * 60 * 1000); // 5 minutes
    return () => clearInterval(interval);
  }, []);

  const quote = MOTIVATIONAL_QUOTES[index];

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-blue-600/20 to-purple-600/20 border border-white/10 rounded-3xl p-8 min-h-[180px] flex flex-col justify-center">
      <div className="absolute top-4 right-8 opacity-10">
        <Quote size={80} />
      </div>
      
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative z-10"
        >
          <p className="text-xl md:text-2xl font-medium text-white italic leading-relaxed">
            "{quote.text}"
          </p>
          <div className="mt-4 flex items-center gap-2">
            <div className="h-px w-8 bg-blue-500" />
            <span className="text-sm font-semibold text-blue-400 uppercase tracking-widest">
              {quote.author}
            </span>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Decorative Blur */}
      <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-blue-500/20 rounded-full blur-3xl" />
      <div className="absolute -top-12 -right-12 w-32 h-32 bg-purple-500/20 rounded-full blur-3xl" />
    </div>
  );
}
