import React, { useState } from 'react';
import { PlusCircle, AlertCircle, ChevronDown, Calendar, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function AddTask({ onAddTask, addToast }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');
  const [dueDate, setDueDate] = useState('');
  const [dueTime, setDueTime] = useState('');
  const [showDescription, setShowDescription] = useState(false);
  const [shake, setShake] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setShake(true);
      addToast('Task Title cannot be empty!', 'error');
      setTimeout(() => setShake(false), 500);
      return;
    }

    onAddTask(
      title.trim(),
      description.trim(),
      priority,
      dueDate ? dueDate : undefined,
      dueTime ? dueTime : undefined
    );
    
    // Reset form fields
    setTitle('');
    setDescription('');
    setPriority('medium');
    setDueDate('');
    setDueTime('');
    setShowDescription(false);
  };

  return (
    <motion.div
      id="add-task-container"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="glass-panel p-5 md:p-6 rounded-3xl border border-white/10 w-full"
    >
      <div className="flex justify-between items-center mb-4">
        <h2 className="font-display text-lg font-bold text-slate-100 flex items-center gap-2">
          <span className="flex h-2 w-2 rounded-full bg-violet-400 animate-pulse" />
          Create New Task
        </h2>
        <button
          id="toggle-description-btn"
          type="button"
          onClick={() => setShowDescription(!showDescription)}
          className="text-xs text-violet-400 hover:text-violet-300 font-medium transition-colors flex items-center gap-1 cursor-pointer"
        >
          {showDescription ? 'Hide Details' : 'Add Details'}
          <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${showDescription ? 'rotate-180' : ''}`} />
        </button>
      </div>

      <form id="add-task-form" onSubmit={handleSubmit} className="flex flex-col gap-4">
        {/* Title Input */}
        <div className="relative">
          <input
            id="task-title-input"
            type="text"
            placeholder="What needs to be done?..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={`w-full px-4 py-3 bg-white/5 border rounded-2xl text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50 transition-all font-sans text-sm ${
              shake ? 'border-rose-500/60 animate-shake animate-bounce' : 'border-white/10'
            }`}
            style={shake ? { animation: 'shake 0.4s ease-in-out' } : {}}
          />
        </div>

        {/* Optional Description Textarea */}
        <AnimatePresence>
          {showDescription && (
            <motion.div
              id="description-input-wrapper"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <textarea
                id="task-desc-textarea"
                placeholder="Add secondary notes, links, or instructions here (optional)..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-2xl text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50 transition-all font-sans text-sm resize-none"
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Due Date & Time Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-violet-400" />
              Target Due Date (Optional)
            </span>
            <input
              id="task-due-date-input"
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="px-4 py-2.5 bg-white/5 border border-white/10 rounded-2xl text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50 transition-all font-sans text-xs"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-pink-400 animate-pulse" />
              Target Due Time (Optional)
            </span>
            <input
              id="task-due-time-input"
              type="time"
              value={dueTime}
              onChange={(e) => setDueTime(e.target.value)}
              className="px-4 py-2.5 bg-white/5 border border-white/10 rounded-2xl text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50 transition-all font-sans text-xs"
            />
          </div>
        </div>

        {/* Priority Selector & Submit Button */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-1">
          {/* Priority Options */}
          <div className="flex flex-col gap-1.5 w-full sm:w-auto">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Priority Level
            </span>
            <div id="priority-selector" className="flex items-center gap-2">
              {/* Low Priority */}
              <button
                id="priority-low-btn"
                type="button"
                onClick={() => setPriority('low')}
                className={`flex-1 sm:flex-none px-3.5 py-1.5 rounded-xl border text-xs font-bold tracking-wide transition-all cursor-pointer ${
                  priority === 'low'
                    ? 'border-emerald-500/50 bg-emerald-500/20 text-emerald-300 shadow-[0_0_12px_rgba(16,185,129,0.2)]'
                    : 'border-white/5 bg-white/5 text-slate-400 hover:bg-white/10'
                }`}
              >
                Low
              </button>

              {/* Medium Priority */}
              <button
                id="priority-medium-btn"
                type="button"
                onClick={() => setPriority('medium')}
                className={`flex-1 sm:flex-none px-3.5 py-1.5 rounded-xl border text-xs font-bold tracking-wide transition-all cursor-pointer ${
                  priority === 'medium'
                    ? 'border-amber-500/50 bg-amber-500/20 text-amber-300 shadow-[0_0_12px_rgba(245,158,11,0.2)]'
                    : 'border-white/5 bg-white/5 text-slate-400 hover:bg-white/10'
                }`}
              >
                Medium
              </button>

              {/* High Priority */}
              <button
                id="priority-high-btn"
                type="button"
                onClick={() => setPriority('high')}
                className={`flex-1 sm:flex-none px-3.5 py-1.5 rounded-xl border text-xs font-bold tracking-wide transition-all cursor-pointer ${
                  priority === 'high'
                    ? 'border-rose-500/50 bg-rose-500/20 text-rose-300 shadow-[0_0_12px_rgba(239,68,68,0.2)]'
                    : 'border-white/5 bg-white/5 text-slate-400 hover:bg-white/10'
                }`}
              >
                High
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            id="add-task-submit-btn"
            type="submit"
            className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold text-sm shadow-[0_4px_20px_rgba(139,92,246,0.35)] hover:shadow-[0_4px_25px_rgba(139,92,246,0.5)] transition-all flex items-center justify-center gap-2 cursor-pointer group active:scale-95"
          >
            <PlusCircle className="w-4 h-4 group-hover:rotate-90 transition-transform duration-300" />
            Add Task
          </button>
        </div>
      </form>

      {/* Shake Keyframe Injection */}
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20%, 60% { transform: translateX(-6px); }
          40%, 80% { transform: translateX(6px); }
        }
      `}</style>
    </motion.div>
  );
}
