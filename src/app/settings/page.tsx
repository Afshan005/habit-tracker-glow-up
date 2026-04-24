'use client';

import React, { useState } from 'react';
import { useAuth } from '@/lib/auth';
import { useData } from '@/lib/store';
import { AuthGuard } from '@/components/AuthGuard';
import { motion } from 'framer-motion';
import { Settings, LogOut, Trash2, User, ChevronRight } from 'lucide-react';
import { todayStr } from '@/lib/utils';
import { useRouter } from 'next/navigation';
import { ReportGenerator } from '@/components/ReportGenerator';

export default function SettingsPage() {
  return <AuthGuard><SettingsContent /></AuthGuard>;
}

function SettingsContent() {
  const { user, logout } = useAuth();
  const { habits, tasks, nonNegs, dayRecords } = useData();
  const router = useRouter();
  const [confirmClear, setConfirmClear] = useState(false);

  const handleLogout = () => { logout(); router.replace('/login'); };


  const handleClear = () => {
    if (!confirmClear) { setConfirmClear(true); return; }
    if (user) {
      ['habits', 'tasks', 'nonneg', 'dayrecords'].forEach(k =>
        localStorage.removeItem(`glowup-${k}-${user.id}`)
      );
    }
    window.location.reload();
  };

  return (
    <>
      <div className="blob-bg" aria-hidden="true" />
      <div className="relative z-10 max-w-2xl mx-auto px-5 pt-10">
        <header className="mb-8">
          <div className="flex items-center gap-2 text-blood font-bold mb-1">
            <Settings size={14} />
            <span className="text-xs uppercase tracking-widest">Preferences</span>
          </div>
          <h1 className="text-3xl font-extrabold text-text-main">Settings</h1>
        </header>

        <div className="space-y-4">
          {/* Account */}
          <Card title="Account">
            <div className="flex items-center gap-4 py-1">
              <div className="w-12 h-12 rounded-2xl bg-blood text-custard flex items-center justify-center text-xl font-extrabold shadow shadow-blood/20">
                {user?.name[0].toUpperCase()}
              </div>
              <div>
                <p className="font-extrabold text-text-main">{user?.name}</p>
                <p className="text-xs text-text-muted">{user?.email}</p>
              </div>
            </div>
          </Card>

          {/* Stats */}
          <Card title="Your Data">
            <div className="grid grid-cols-4 gap-2">
              {[
                { label: 'Habits', val: habits.length },
                { label: 'Tasks', val: tasks.length },
                { label: 'Non-Negs', val: nonNegs.length },
                { label: 'Days Done', val: dayRecords.length },
              ].map(({ label, val }) => (
                <div key={label} className="text-center p-3 rounded-2xl bg-custard/70">
                  <p className="text-lg font-extrabold text-blood">{val}</p>
                  <p className="text-[10px] text-text-muted font-semibold">{label}</p>
                </div>
              ))}
            </div>
          </Card>

          {/* Data management */}
          <Card title="Data Management">
            <div className="py-2">
              <p className="text-xs text-text-muted mb-4">Export your habits, tasks, and progress into a clean printable report.</p>
              <ReportGenerator />
            </div>
          </Card>

          {/* Danger */}
          <Card title="Danger Zone" danger>
            <div className="flex items-center justify-between py-1">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-accent-red/10 text-accent-red"><Trash2 size={17} /></div>
                <div>
                  <p className="text-sm font-bold text-text-main">Clear All Data</p>
                  <p className="text-xs text-text-muted">Permanently delete all habits & history</p>
                </div>
              </div>
              <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }} onClick={handleClear}
                className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all ${
                  confirmClear ? 'bg-accent-red text-white animate-pulse' : 'bg-accent-red/10 text-accent-red hover:bg-accent-red/20'
                }`}>
                {confirmClear ? 'Confirm?' : 'Clear'}
              </motion.button>
            </div>
            {confirmClear && (
              <p className="text-xs text-accent-red/70 mt-2 text-center">
                Click again to permanently delete.{' '}
                <button onClick={() => setConfirmClear(false)} className="underline">Cancel</button>
              </p>
            )}
          </Card>

          {/* Logout */}
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} onClick={handleLogout}
            className="w-full flex items-center justify-center gap-3 py-4 rounded-3xl bg-blood text-custard font-extrabold shadow-lg shadow-blood/20 hover:bg-blood-light transition-colors">
            <LogOut size={19} /> Sign Out
          </motion.button>

          <p className="text-center text-xs text-text-muted/60 pb-4">
            GlowUp v1.0 · Made with 🌿 for consistent growth
          </p>
        </div>
      </div>
    </>
  );
}

function Card({ title, children, danger = false }: { title: string; children: React.ReactNode; danger?: boolean }) {
  return (
    <div className={`p-5 rounded-3xl border bg-white/60 shadow-soft ${danger ? 'border-accent-red/20' : 'border-sage/25'}`}
      style={{ backdropFilter: 'blur(8px)' }}>
      <p className={`text-[10px] font-extrabold uppercase tracking-widest mb-4 ${danger ? 'text-accent-red/70' : 'text-text-muted'}`}>
        {title}
      </p>
      {children}
    </div>
  );
}

function ActionRow({ icon: Icon, label, description, onClick }: {
  icon: React.ElementType; label: string; description: string; onClick: () => void;
}) {
  return (
    <motion.button whileHover={{ x: 3 }} whileTap={{ scale: 0.98 }} onClick={onClick}
      className="w-full flex items-center justify-between py-1 rounded-xl hover:bg-sage/10 transition-all cursor-pointer">
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-xl bg-sage/20 text-sage-dark"><Icon size={17} /></div>
        <div className="text-left">
          <p className="text-sm font-bold text-text-main">{label}</p>
          <p className="text-xs text-text-muted">{description}</p>
        </div>
      </div>
      <ChevronRight size={16} className="text-text-muted/50" />
    </motion.button>
  );
}
