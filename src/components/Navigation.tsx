'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, BookOpen, CheckSquare, BarChart3, Settings } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '@/lib/auth';

const navItems = [
  { href: '/',         icon: Home,        label: 'Today'    },
  { href: '/habits',   icon: BookOpen,    label: 'Habits'   },
  { href: '/tasks',    icon: CheckSquare, label: 'Tasks'    },
  { href: '/stats',    icon: BarChart3,   label: 'Stats'    },
  { href: '/settings', icon: Settings,    label: 'Settings' },
];

const popEase = [0.25, 0.8, 0.25, 1] as const;
const HIDE_ON = ['/login', '/signup'];

export function Navigation() {
  const pathname = usePathname();
  const { user } = useAuth();

  if (HIDE_ON.includes(pathname) || !user) return null;

  return (
    <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: popEase }}
        className="flex items-end gap-1 p-2 rounded-3xl border border-sage/30"
        style={{
          background: 'rgba(240, 247, 255, 0.85)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          boxShadow: '0 8px 32px -4px rgba(30, 58, 138, 0.12), 0 2px 8px -2px rgba(30, 58, 138, 0.06)',
        }}
      >
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return <NavButton key={item.href} {...item} isActive={isActive} />;
        })}
      </motion.div>
    </nav>
  );
}

interface NavButtonProps {
  href: string;
  icon: React.ElementType;
  label: string;
  isActive: boolean;
}

function NavButton({ href, icon: Icon, label, isActive }: NavButtonProps) {
  const popEase = [0.25, 0.8, 0.25, 1] as const;
  return (
    <Link href={href} className="outline-none select-none">
      <motion.div
        className="relative flex flex-col items-center gap-1 px-4 py-2.5 rounded-2xl cursor-pointer"
        whileHover={{ y: -4, scale: 1.08, transition: { duration: 0.22, ease: popEase } }}
        whileTap={{ scale: 0.94, y: -1, transition: { duration: 0.12, ease: 'easeIn' } }}
        style={{ WebkitTapHighlightColor: 'transparent' }}
      >
        {isActive && (
          <motion.div
            layoutId="nav-active-bg"
            className="absolute inset-0 rounded-2xl"
            style={{
              background: 'rgba(30, 58, 138, 0.08)',
              boxShadow: '0 0 0 1.5px rgba(30, 58, 138, 0.12), 0 4px 12px -2px rgba(30, 58, 138, 0.15)',
            }}
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
          />
        )}
        <motion.div animate={isActive ? { scale: 1.12 } : { scale: 1 }}
          transition={{ type: 'spring', stiffness: 400, damping: 22 }}>
          <Icon size={19} strokeWidth={isActive ? 2.5 : 1.8}
            className={isActive ? 'text-blood' : 'text-text-muted'} />
        </motion.div>
        <span className={`text-[10px] leading-none font-${isActive ? 'bold' : 'medium'} ${isActive ? 'text-blood' : 'text-text-muted'}`}>
          {label}
        </span>
        {isActive && (
          <motion.span layoutId="nav-dot"
            className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-blood"
            transition={{ type: 'spring', stiffness: 380, damping: 30 }} />
        )}
      </motion.div>
    </Link>
  );
}
