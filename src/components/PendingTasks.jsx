import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ClipboardCheck, Sparkles, Inbox } from 'lucide-react';
import TaskCard from './TaskCard';

export default function PendingTasks({
  tasks,
  totalCount,
  onComplete,
  onEdit,
  onDelete,
  searchQuery,
}) {
  return (
    <div id="pending-tasks-section" className="flex flex-col gap-4">
      <div className="flex items-center justify-between border-b border-white/5 pb-2">
        <h2 className="font-display text-lg font-bold text-slate-100 flex items-center gap-2">
          <Inbox className="w-5 h-5 text-violet-400" />
          Pending Tasks
          <span id="pending-badge-count" className="text-xs bg-white/10 text-slate-300 px-2 py-0.5 rounded-full font-mono">
            {tasks.length}
          </span>
        </h2>
      </div>

      {totalCount === 0 ? (
        /* Actual empty state: no tasks exist */
        <motion.div
          id="pending-empty-state"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="glass-panel p-10 rounded-3xl border border-white/5 flex flex-col items-center text-center gap-4 bg-gradient-to-b from-white/[0.02] to-transparent"
        >
          <div className="p-4 bg-violet-500/10 rounded-full text-violet-400 border border-violet-500/20 shadow-[0_0_20px_rgba(139,92,246,0.15)] animate-bounce-slow">
            <Sparkles className="w-8 h-8" />
          </div>
          <div className="flex flex-col gap-1">
            <h3 className="font-display text-lg font-bold text-slate-200">No Tasks Yet</h3>
            <p className="text-xs text-slate-400 max-w-xs mx-auto">
              Your plate is clean! Add a new task above to begin organizing your daily flow.
            </p>
          </div>
        </motion.div>
      ) : tasks.length === 0 ? (
        /* Search query matches empty state */
        <motion.div
          id="pending-search-empty"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="glass-panel p-8 rounded-3xl border border-white/5 flex flex-col items-center text-center gap-2"
        >
          <span className="text-sm text-slate-400 font-medium">No pending tasks match "{searchQuery}"</span>
        </motion.div>
      ) : (
        /* Cards Grid */
        <div id="pending-tasks-grid" className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <AnimatePresence mode="popLayout">
            {tasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onComplete={onComplete}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Animation Custom Keyframes for slow bounce */}
      <style>{`
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 4s infinite ease-in-out;
        }
      `}</style>
    </div>
  );
}
