import React from 'react';
import { Calendar, Clock, Check, Edit3, Trash2, CheckSquare } from 'lucide-react';
import { motion } from 'motion/react';

export default function TaskCard({ task, onComplete, onEdit, onDelete }) {
  const getPriorityStyles = (priority) => {
    switch (priority) {
      case 'high':
        return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
      case 'medium':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case 'low':
      default:
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
    }
  };

  const priorityLabel = task.priority.charAt(0).toUpperCase() + task.priority.slice(1);

  const formatDueDate = (dateStr) => {
    if (!dateStr) return '';
    try {
      // Split YYYY-MM-DD to avoid timezone shifts
      const parts = dateStr.split('-');
      if (parts.length !== 3) return dateStr;
      const date = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
      if (isNaN(date.getTime())) return dateStr;
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
    } catch {
      return dateStr;
    }
  };

  const formatDueTime = (timeStr) => {
    if (!timeStr) return '';
    try {
      const parts = timeStr.split(':');
      if (parts.length < 2) return timeStr;
      const hour = parseInt(parts[0], 10);
      const minute = parseInt(parts[1], 10);
      const ampm = hour >= 12 ? 'PM' : 'AM';
      const formattedHour = hour % 12 || 12;
      const formattedMinute = minute < 10 ? `0${minute}` : minute;
      return `${formattedHour}:${formattedMinute} ${ampm}`;
    } catch {
      return timeStr;
    }
  };

  return (
    <motion.div
      id={`task-card-${task.id}`}
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className={`glass-panel p-5 rounded-2.5xl border flex flex-col justify-between gap-4 transition-all duration-300 hover:-translate-y-1 ${
        task.isCompleted
          ? 'border-emerald-500/20 hover:border-emerald-500/40 hover:shadow-[0_8px_30px_rgb(16,185,129,0.08)] bg-emerald-950/5'
          : 'border-white/10 hover:border-white/20 hover:shadow-2xl'
      }`}
    >
      <div className="flex flex-col gap-2">
        {/* Top bar with Priority Badge and Complete Tick */}
        <div className="flex items-center justify-between">
          <span
            id={`priority-badge-${task.id}`}
            className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider border ${getPriorityStyles(
              task.priority
            )}`}
          >
            {priorityLabel}
          </span>

          {task.isCompleted && (
            <div
              id={`completed-badge-${task.id}`}
              className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase bg-emerald-500/15 border border-emerald-500/20 text-emerald-400"
            >
              <Check className="w-3.5 h-3.5 stroke-[3px]" />
              Completed
            </div>
          )}
        </div>

        {/* Task Title & Description */}
        <div className="mt-1">
          <h3
            id={`task-title-text-${task.id}`}
            className={`text-base font-bold tracking-tight ${
              task.isCompleted
                ? 'line-through text-slate-500 dark:text-slate-500 decoration-slate-600 decoration-2'
                : 'text-slate-100 dark:text-slate-100'
            }`}
          >
            {task.title}
          </h3>

          {task.description && (
            <p
              id={`task-desc-text-${task.id}`}
              className={`text-xs mt-1.5 line-clamp-3 leading-relaxed ${
                task.isCompleted ? 'text-slate-600' : 'text-slate-400'
              }`}
            >
              {task.description}
            </p>
          )}
        </div>
      </div>

      {/* Date & Time display */}
      <div className="flex flex-col gap-2 pt-3 border-t border-white/5 text-[10px] font-medium text-slate-500">
        {/* Creation Timestamp */}
        <div id={`created-time-container-${task.id}`} className="flex items-center flex-wrap gap-x-2 gap-y-0.5">
          <span className="text-slate-400 uppercase tracking-wider font-semibold">Added:</span>
          <div className="flex items-center gap-1">
            <Calendar className="w-3 h-3 text-slate-500" />
            <span>{task.createdDate}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3 text-slate-500" />
            <span>{task.createdTime}</span>
          </div>
        </div>

        {/* Target Due Timestamp */}
        {(task.dueDate || task.dueTime) && (
          <div id={`due-time-container-${task.id}`} className="flex items-center flex-wrap gap-x-2 gap-y-0.5 text-violet-400 font-semibold">
            <span className="text-violet-400/80 uppercase tracking-wider font-bold">Due:</span>
            {task.dueDate && (
              <div className="flex items-center gap-1">
                <Calendar className="w-3 h-3 text-violet-400" />
                <span>{formatDueDate(task.dueDate)}</span>
              </div>
            )}
            {task.dueTime && (
              <div className="flex items-center gap-1">
                <Clock className="w-3 h-3 text-violet-400 animate-pulse" />
                <span>{formatDueTime(task.dueTime)}</span>
              </div>
            )}
          </div>
        )}

        {/* Completion Timestamp */}
        {task.isCompleted && task.completedDate && task.completedTime && (
          <div id={`completed-time-container-${task.id}`} className="flex items-center flex-wrap gap-x-2 gap-y-0.5 text-emerald-400/80">
            <span className="uppercase tracking-wider font-semibold">Done:</span>
            <div className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              <span>{task.completedDate}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              <span>{task.completedTime}</span>
            </div>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div id={`task-card-actions-${task.id}`} className="flex items-center gap-2 mt-1">
        {/* Complete Button (Only if pending) */}
        {!task.isCompleted && onComplete && (
          <button
            id={`complete-task-btn-${task.id}`}
            onClick={() => onComplete(task.id)}
            className="flex-1 py-2 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 hover:text-emerald-300 border border-emerald-500/20 transition-all font-semibold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
            title="Mark as Completed"
          >
            <CheckSquare className="w-3.5 h-3.5" />
            Complete
          </button>
        )}

        {/* Edit Button */}
        <button
          id={`edit-task-btn-${task.id}`}
          onClick={() => onEdit(task)}
          className={`py-2 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 hover:text-amber-300 border border-amber-500/20 transition-all font-semibold text-xs flex items-center justify-center gap-1.5 cursor-pointer ${
            task.isCompleted ? 'flex-1' : 'px-3.5'
          }`}
          title="Edit Task"
        >
          <Edit3 className="w-3.5 h-3.5" />
          {task.isCompleted && 'Edit'}
        </button>

        {/* Delete Button */}
        <button
          id={`delete-task-btn-${task.id}`}
          onClick={() => onDelete(task.id)}
          className={`py-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 hover:text-rose-300 border border-rose-500/20 transition-all font-semibold text-xs flex items-center justify-center gap-1.5 cursor-pointer ${
            task.isCompleted ? 'flex-1' : 'px-3.5'
          }`}
          title="Delete Task"
        >
          <Trash2 className="w-3.5 h-3.5" />
          {task.isCompleted && 'Delete'}
        </button>
      </div>
    </motion.div>
  );
}
