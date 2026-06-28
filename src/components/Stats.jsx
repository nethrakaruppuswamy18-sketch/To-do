import React from 'react';
import { ClipboardList, AlertCircle, CheckCircle, Percent } from 'lucide-react';
import { motion } from 'motion/react';

export default function Stats({ total, pending, completed }) {
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

  const statsItems = [
    {
      id: 'stat-total',
      label: 'Total Tasks',
      value: total,
      icon: ClipboardList,
      color: 'text-violet-400',
      bgColor: 'bg-violet-500/10',
      borderColor: 'border-violet-500/20',
    },
    {
      id: 'stat-pending',
      label: 'Pending Tasks',
      value: pending,
      icon: AlertCircle,
      color: 'text-amber-400',
      bgColor: 'bg-amber-500/10',
      borderColor: 'border-amber-500/20',
    },
    {
      id: 'stat-completed',
      label: 'Completed Tasks',
      value: completed,
      icon: CheckCircle,
      color: 'text-emerald-400',
      bgColor: 'bg-emerald-500/10',
      borderColor: 'border-emerald-500/20',
    },
    {
      id: 'stat-rate',
      label: 'Completion Rate',
      value: `${completionRate}%`,
      icon: Percent,
      color: 'text-pink-400',
      bgColor: 'bg-pink-500/10',
      borderColor: 'border-pink-500/20',
    },
  ];

  return (
    <div id="stats-container" className="grid grid-cols-2 lg:grid-cols-4 gap-4 w-full">
      {statsItems.map((item, index) => {
        const Icon = item.icon;
        return (
          <motion.div
            id={item.id}
            key={item.label}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className={`glass-panel p-4 rounded-2xl border ${item.borderColor} flex flex-col justify-between h-28 relative overflow-hidden group hover:scale-[1.02] hover:border-white/20 transition-all`}
          >
            {/* Background Accent Decorative Circle */}
            <div className={`absolute -right-6 -bottom-6 w-20 h-20 rounded-full ${item.bgColor} blur-xl group-hover:scale-125 transition-transform duration-500`} />

            <div className="flex justify-between items-start">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                {item.label}
              </span>
              <div className={`p-2 rounded-xl ${item.bgColor} ${item.color}`}>
                <Icon className="w-4 h-4" />
              </div>
            </div>

            <div className="flex flex-col mt-2">
              <span className={`text-2xl md:text-3xl font-extrabold font-display ${item.color}`}>
                {item.value}
              </span>
            </div>
          </motion.div>
        );
      })}

      {/* Completion Progress Bar */}
      <motion.div
        id="completion-progress-card"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="col-span-2 lg:col-span-4 glass-panel p-4 rounded-2xl border border-white/5 flex flex-col gap-2"
      >
        <div className="flex justify-between items-center text-xs font-semibold uppercase tracking-wider text-slate-400">
          <span>Daily Completion Progress</span>
          <span className="text-violet-400 font-mono">{completionRate}% Done</span>
        </div>
        <div className="w-full bg-black/40 rounded-full h-3 overflow-hidden p-[2px] border border-white/5">
          <motion.div
            id="completion-progress-bar"
            className="h-full bg-gradient-to-r from-violet-500 via-pink-500 to-emerald-500 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${completionRate}%` }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          />
        </div>
      </motion.div>
    </div>
  );
}
