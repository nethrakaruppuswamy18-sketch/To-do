import React, { useState, useEffect } from 'react';
import { Sun, Moon, Calendar, Clock } from 'lucide-react';
import { motion } from 'motion/react';

export default function Header({ isDarkMode, setIsDarkMode }) {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    });
  };

  return (
    <motion.header
      id="app-header"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-6 border-b border-white/10"
    >
      <div id="header-branding">
        <h1 className="font-display text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-violet-400 via-pink-400 to-amber-300">
          Daily Planner
        </h1>
        <p className="text-sm font-medium mt-1 text-slate-300 dark:text-slate-400 light:text-slate-600">
          Organize your day efficiently
        </p>
      </div>

      <div id="header-controls" className="flex flex-wrap items-center gap-3 w-full md:w-auto">
        {/* Date & Time Widget */}
        <div 
          id="date-time-widget"
          className="flex items-center gap-4 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs md:text-sm font-medium text-slate-200 shadow-sm"
        >
          <div className="flex items-center gap-1.5 border-r border-white/10 pr-3">
            <Calendar className="w-4 h-4 text-violet-400" />
            <span>{formatDate(currentTime)}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-pink-400 animate-pulse" />
            <span className="font-mono tracking-wider">{formatTime(currentTime)}</span>
          </div>
        </div>

        {/* Theme Toggle */}
        <button
          id="theme-toggle-btn"
          onClick={() => setIsDarkMode(!isDarkMode)}
          className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-all cursor-pointer shadow-sm flex items-center justify-center relative group"
          title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          <motion.div
            initial={false}
            animate={{ rotate: isDarkMode ? 0 : 180 }}
            transition={{ type: 'spring', stiffness: 200, damping: 10 }}
          >
            {isDarkMode ? (
              <Sun className="w-5 h-5 text-amber-300 group-hover:scale-110 transition-transform" />
            ) : (
              <Moon className="w-5 h-5 text-indigo-400 group-hover:scale-110 transition-transform" />
            )}
          </motion.div>
        </button>
      </div>
    </motion.header>
  );
}
