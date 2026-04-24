'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth';
import { motion } from 'framer-motion';
import { User, Mail, Lock, Eye, EyeOff } from 'lucide-react';

export default function SignupPage() {
  const { signup } = useAuth();
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name.trim()) { setError('Please enter your name.'); return; }
    setLoading(true);
    const result = await signup(name, email, password);
    setLoading(false);
    if (result.error) { setError(result.error); return; }
    router.replace('/');
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden bg-custard">
      <div className="blob-bg" aria-hidden="true" />

      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: [0.25, 0.8, 0.25, 1] }}
        className="relative z-10 w-full max-w-md"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-3xl bg-blood text-white text-2xl mb-4 shadow-lg shadow-blood/20">
            🌿
          </div>
          <h1 className="text-3xl font-extrabold text-text-main">GlowUp</h1>
          <p className="text-text-muted text-sm mt-1">Your daily growth companion.</p>
        </div>

        {/* Card */}
        <div className="bg-white/70 backdrop-blur-lg rounded-3xl border border-sage/25 shadow-soft p-8">
          <div className="flex items-center gap-2 text-blood font-bold mb-1">
            <span className="text-xs uppercase tracking-widest">✨ Start Journey</span>
          </div>
          <h2 className="text-2xl font-extrabold text-text-main mb-6">Create account</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <InputField
              icon={User} type="text" placeholder="Your name"
              value={name} onChange={setName} required
            />
            <InputField
              icon={Mail} type="email" placeholder="Email address"
              value={email} onChange={setEmail} required
            />
            <div className="relative">
              <InputField
                icon={Lock} type={showPw ? 'text' : 'password'} placeholder="Password (min 6 chars)"
                value={password} onChange={setPassword} required
              />
              <button type="button" onClick={() => setShowPw(v => !v)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted hover:text-blood transition-colors">
                {showPw ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>

            {error && (
              <motion.p initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }}
                className="text-xs font-semibold text-accent-red bg-accent-red/8 rounded-xl px-4 py-3">
                {error}
              </motion.p>
            )}

            <motion.button
              whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
              type="submit" disabled={loading}
              className="w-full py-4 bg-blood text-white rounded-2xl font-extrabold shadow-lg shadow-blood/20 hover:bg-blood-light transition-colors disabled:opacity-60 mt-2"
            >
              {loading ? 'Creating...' : 'Get Started'}
            </motion.button>
          </form>
        </div>

        <p className="text-center text-sm text-text-muted mt-6">
          Already have an account?{' '}
          <Link href="/login" className="font-bold text-blood hover:underline">Sign in</Link>
        </p>
      </motion.div>
    </div>
  );
}

function InputField({
  icon: Icon, type, placeholder, value, onChange, required,
}: {
  icon: React.ElementType; type: string; placeholder: string;
  value: string; onChange: (v: string) => void; required?: boolean;
}) {
  return (
    <div className="relative">
      <Icon size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none" />
      <input
        type={type} placeholder={placeholder} value={value}
        onChange={e => onChange(e.target.value)} required={required}
        className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-custard/60 border-2 border-sage/25 text-text-main placeholder-text-muted/60 font-medium focus:border-blood/40 focus:bg-white outline-none transition-all"
      />
    </div>
  );
}
