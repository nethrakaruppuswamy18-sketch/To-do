import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <motion.footer
      id="app-footer"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.6 }}
      className="w-full mt-12 py-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-medium"
    >
      <div className="flex items-center gap-1.5">
        <Sparkles className="w-3.5 h-3.5 text-violet-400" />
        <span>Daily Planner — Organize your day beautifully</span>
      </div>

      <div className="flex items-center gap-1">
        <span>© {currentYear}</span>
        <span className="text-slate-400">Daily Planner</span>
        <span className="mx-1">•</span>
        <span>Crafted with</span>
        <Heart className="w-3 h-3 text-rose-500 fill-rose-500 animate-pulse" />
        <span>for a refined workflow</span>
      </div>
    </motion.footer>
  );
}
