import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, ClipboardCheck, Trophy } from 'lucide-react';
import TaskCard from './TaskCard';

export default function CompletedTasks({
  tasks,
  totalCount,
  onEdit,
  onDelete,
  searchQuery,
}) {
  return (
    <div id="completed-tasks-section" className="flex flex-col gap-4">
      <div className="flex items-center justify-between border-b border-white/5 pb-2">
        <h2 className="font-display text-lg font-bold text-slate-100 flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          Completed Tasks
          <span id="completed-badge-count" className="text-xs bg-emerald-500/10 text-emerald-300 px-2 py-0.5 rounded-full font-mono">
            {tasks.length}
          </span>
        </h2>
      </div>

      {totalCount === 0 ? (
        /* Actual empty state: no completed tasks */
        <motion.div
          id="completed-empty-state"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="glass-panel p-10 rounded-3xl border border-white/5 flex flex-col items-center text-center gap-4 bg-gradient-to-b from-white/[0.01] to-transparent"
        >
          <div className="p-4 bg-emerald-500/10 rounded-full text-emerald-400 border border-emerald-500/20 shadow-[0_0_20px_rgba(16,185,129,0.15)]">
            <ClipboardCheck className="w-8 h-8" />
          </div>
          <div className="flex flex-col gap-1">
            <h3 className="font-display text-lg font-bold text-slate-200">No Completed Tasks</h3>
            <p className="text-xs text-slate-400 max-w-xs mx-auto">
              Finish some tasks and mark them complete to fill your daily achievement log!
            </p>
          </div>
        </motion.div>
      ) : tasks.length === 0 ? (
        /* Search empty state */
        <motion.div
          id="completed-search-empty"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="glass-panel p-8 rounded-3xl border border-white/5 flex flex-col items-center text-center gap-2"
        >
          <span className="text-sm text-slate-400 font-medium">No completed tasks match "{searchQuery}"</span>
        </motion.div>
      ) : (
        /* Cards Grid */
        <div id="completed-tasks-grid" className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <AnimatePresence mode="popLayout">
            {tasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
