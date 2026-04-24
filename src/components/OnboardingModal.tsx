'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useData } from '@/lib/store';

const QUESTIONS = [
  {
    id: 'problem',
    text: 'Which problem do you face most?',
    options: ['No clear goals', 'Delay starting tasks', 'Feel stressed often', 'Hard to stay consistent'],
  },
  {
    id: 'procrastinate',
    text: 'Do you procrastinate?',
    options: ['Never', 'Rarely', 'Sometimes', 'Often'],
  },
  {
    id: 'start',
    text: 'When do you start after setting a goal?',
    options: ['Immediately', 'After some time', 'Wait for the right moment', 'Need reminders'],
  },
  {
    id: 'delay',
    text: 'Why do you delay tasks?',
    options: ['Not prepared', 'Fear of failure', 'Don’t know where to start', 'Low motivation'],
  },
  {
    id: 'motivation',
    text: 'What motivates you to build habits?',
    options: ['Achieve goals', 'Feel better', 'Improve health', 'Become better version of myself'],
  },
];

export function OnboardingModal() {
  const { saveOnboarding } = useData();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const handleSelect = (option: string) => {
    const newAnswers = { ...answers, [QUESTIONS[step].id]: option };
    setAnswers(newAnswers);
    
    if (step < QUESTIONS.length - 1) {
      setStep(step + 1);
    } else {
      saveOnboarding(newAnswers);
    }
  };

  const currentQuestion = QUESTIONS[step];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="w-full max-w-lg bg-slate-900 border border-white/10 rounded-3xl p-8 shadow-2xl relative overflow-hidden"
      >
        {/* Progress Bar */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-white/5">
          <motion.div 
            className="h-full bg-blue-500"
            initial={{ width: 0 }}
            animate={{ width: `${((step + 1) / QUESTIONS.length) * 100}%` }}
          />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="space-y-2">
              <span className="text-blue-400 text-sm font-semibold tracking-wider uppercase">
                Step {step + 1} of {QUESTIONS.length}
              </span>
              <h2 className="text-2xl font-bold text-white leading-tight">
                {currentQuestion.text}
              </h2>
            </div>

            <div className="grid gap-3">
              {currentQuestion.options.map((option) => (
                <button
                  key={option}
                  onClick={() => handleSelect(option)}
                  className="w-full text-left p-4 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:bg-blue-500/10 hover:border-blue-500/50 hover:text-white transition-all duration-200 group"
                >
                  <div className="flex items-center justify-between">
                    <span>{option}</span>
                    <div className="w-5 h-5 rounded-full border border-white/20 group-hover:border-blue-500 flex items-center justify-center transition-colors">
                      <div className="w-2.5 h-2.5 rounded-full bg-blue-500 scale-0 group-hover:scale-100 transition-transform" />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 flex justify-between items-center text-xs text-slate-500">
          <p>Your answers help us personalize your experience.</p>
          {step > 0 && (
            <button 
              onClick={() => setStep(step - 1)}
              className="hover:text-white transition-colors"
            >
              Go Back
            </button>
          )}
        </div>
      </motion.div>
    </div>
  );
}
