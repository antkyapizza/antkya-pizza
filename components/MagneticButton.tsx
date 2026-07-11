'use client';

import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'solid' | 'ghost';
  onClick?: () => void;
  href?: string;
}

export function MagneticButton({
  children,
  className,
  variant = 'solid',
  onClick,
  href,
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement | HTMLButtonElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.35;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.35;
    setPos({ x, y });
  };

  const reset = () => setPos({ x: 0, y: 0 });

  const base = cn(
    'group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-8 py-4 font-body text-sm font-semibold tracking-wide transition-shadow duration-300',
    variant === 'solid'
      ? 'bg-antakya-500 text-cream shadow-glow-green hover:shadow-[0_0_60px_-6px_rgba(76,122,87,0.8)]'
      : 'border border-cream/25 text-current backdrop-blur-sm hover:border-cream/50',
    className
  );

  const content = (
    <motion.span
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: 'spring', stiffness: 200, damping: 15, mass: 0.3 }}
      className="flex items-center gap-2"
    >
      {children}
    </motion.span>
  );

  if (href) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        onMouseMove={handleMouseMove}
        onMouseLeave={reset}
        className={base}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
      onClick={onClick}
      className={base}
    >
      {content}
    </button>
  );
}
