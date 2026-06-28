import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, Check, AlertTriangle, AlertCircle, Info, Sparkles, CheckSquare, 
  Trash2, Edit3, ShieldAlert, Loader2 
} from 'lucide-react';

import Header from './components/Header';
import Stats from './components/Stats';
import SearchBar from './components/SearchBar';
import AddTask from './components/AddTask';
import PendingTasks from './components/PendingTasks';
import CompletedTasks from './components/CompletedTasks';
import Footer from './components/Footer';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [editingTask, setEditingTask] = useState(null);
  const [deletingTaskId, setDeletingTaskId] = useState(null);
  const [toasts, setToasts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize: Load tasks and theme from localStorage
  useEffect(() => {
    // Tasks
    const storedTasks = localStorage.getItem('daily_planner_tasks');
    if (storedTasks) {
      try {
        setTasks(JSON.parse(storedTasks));
      } catch (err) {
        console.error('Failed to parse stored tasks', err);
      }
    }

    // Theme
    const storedTheme = localStorage.getItem('daily_planner_theme');
    if (storedTheme) {
      setIsDarkMode(storedTheme === 'dark');
    } else {
      setIsDarkMode(true); // Default to dark mode as requested
    }

    // Simulate refined loading state
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  // Save tasks to localStorage when they change
  const saveTasksToStorage = (updatedTasks) => {
    localStorage.setItem('daily_planner_tasks', JSON.stringify(updatedTasks));
  };

  // Sync theme changes with DOM and localStorage
  useEffect(() => {
    const root = document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
    localStorage.setItem('daily_planner_theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  // Toast helper
  const addToast = (message, type) => {
    const id = Date.now().toString();
    const newToast = { id, message, type };
    setToasts((prev) => [...prev, newToast]);
    
    // Automatically dismiss toast after 3 seconds
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Handle Add Task
  const handleAddTask = (title, description, priority, dueDate, dueTime) => {
    const now = new Date();
    const createdDate = now.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
    const createdTime = now.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });

    const newTask = {
      id: Date.now().toString(),
      title,
      description,
      priority,
      isCompleted: false,
      createdDate,
      createdTime,
      dueDate,
      dueTime,
    };

    const updatedTasks = [newTask, ...tasks];
    setTasks(updatedTasks);
    saveTasksToStorage(updatedTasks);
    addToast('Task added successfully!', 'success');
  };

  // Handle Complete Task
  const handleCompleteTask = (id) => {
    const now = new Date();
    const completedDate = now.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
    const completedTime = now.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });

    const updatedTasks = tasks.map((task) => {
      if (task.id === id) {
        return {
          ...task,
          isCompleted: true,
          completedDate,
          completedTime,
        };
      }
      return task;
    });

    setTasks(updatedTasks);
    saveTasksToStorage(updatedTasks);
    addToast('Task marked as completed!', 'success');
  };

  // Handle Update Task (Edit submit)
  const handleUpdateTask = (e) => {
    e.preventDefault();
    if (!editingTask || !editingTask.title.trim()) {
      addToast('Task title is required!', 'error');
      return;
    }

    const updatedTasks = tasks.map((task) => {
      if (task.id === editingTask.id) {
        return {
          ...task,
          title: editingTask.title.trim(),
          description: editingTask.description.trim(),
          priority: editingTask.priority,
          dueDate: editingTask.dueDate ? editingTask.dueDate : undefined,
          dueTime: editingTask.dueTime ? editingTask.dueTime : undefined,
        };
      }
      return task;
    });

    setTasks(updatedTasks);
    saveTasksToStorage(updatedTasks);
    addToast('Task updated successfully!', 'success');
    setEditingTask(null);
  };

  // Handle Delete Task Confirmation
  const handleDeleteTaskRequest = (id) => {
    setDeletingTaskId(id);
  };

  const handleConfirmDelete = () => {
    if (!deletingTaskId) return;

    const updatedTasks = tasks.filter((task) => task.id !== deletingTaskId);
    setTasks(updatedTasks);
    saveTasksToStorage(updatedTasks);
    addToast('Task deleted permanently!', 'warning');
    setDeletingTaskId(null);
  };

  // Filter tasks based on Search query
  const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const pendingTasks = filteredTasks.filter((task) => !task.isCompleted);
  const completedTasks = filteredTasks.filter((task) => task.isCompleted);

  // Unfiltered counts for empty state logic
  const totalPendingRaw = tasks.filter((t) => !t.isCompleted).length;
  const totalCompletedRaw = tasks.filter((t) => t.isCompleted).length;

  return (
    <div
      id="app-root-container"
      className={`min-h-screen relative overflow-hidden transition-colors duration-500 font-sans ${
        isDarkMode
          ? 'bg-slate-950 text-slate-100'
          : 'bg-slate-50 text-slate-800'
      }`}
    >
      {/* Decorative Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-[40%] left-[60%] w-[35%] h-[35%] bg-pink-500/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Initial Loading Splash Screen */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            id="splash-loading-screen"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-100 flex flex-col items-center justify-center bg-slate-950 text-white"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center gap-4 text-center"
            >
              <div className="p-5 bg-gradient-to-tr from-violet-600 to-indigo-600 rounded-3xl shadow-[0_0_50px_rgba(139,92,246,0.3)] border border-violet-500/30 animate-pulse-slow">
                <CheckSquare className="w-12 h-12 text-white stroke-[2.5]" />
              </div>
              <h1 className="font-display text-3xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-violet-400 via-pink-400 to-amber-300">
                Daily Planner
              </h1>
              <p className="text-xs text-slate-400 font-medium tracking-wider uppercase flex items-center gap-2">
                <Loader2 className="w-3.5 h-3.5 animate-spin text-violet-400" />
                Initializing Workspace...
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Container */}
      {!isLoading && (
        <div id="main-content-layout" className="max-w-6xl mx-auto px-4 py-8 md:py-12 flex flex-col gap-8 relative z-10">
          
          {/* Header Module */}
          <Header isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />

          {/* Stats Dashboard */}
          <Stats
            total={tasks.length}
            pending={tasks.filter((t) => !t.isCompleted).length}
            completed={tasks.filter((t) => t.isCompleted).length}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mt-2">
            
            {/* Left Column: Create Task Form */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <AddTask onAddTask={handleAddTask} addToast={addToast} />
            </div>

            {/* Right Column: Search & Lists */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              
              {/* Real-time Search */}
              <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

              {/* Pending Tasks Module */}
              <PendingTasks
                tasks={pendingTasks}
                totalCount={totalPendingRaw}
                onComplete={handleCompleteTask}
                onEdit={setEditingTask}
                onDelete={handleDeleteTaskRequest}
                searchQuery={searchQuery}
              />

              {/* Completed Tasks Module */}
              <CompletedTasks
                tasks={completedTasks}
                totalCount={totalCompletedRaw}
                onEdit={setEditingTask}
                onDelete={handleDeleteTaskRequest}
                searchQuery={searchQuery}
              />
            </div>
          </div>

          {/* Footer Module */}
          <Footer />
        </div>
      )}

      {/* Modal Dialog: Edit Task */}
      <AnimatePresence>
        {editingTask && (
          <div id="edit-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
            <motion.div
              id="edit-modal-card"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="glass-panel p-6 rounded-3xl border border-white/15 max-w-md w-full flex flex-col gap-4 relative"
            >
              <button
                id="close-edit-modal-btn"
                type="button"
                onClick={() => setEditingTask(null)}
                className="absolute top-4 right-4 text-slate-400 hover:text-white cursor-pointer transition-colors"
              >
                <X className="w-5 h-5 bg-white/5 rounded-full p-1" />
              </button>

              <div className="flex items-center gap-2 border-b border-white/5 pb-3">
                <Edit3 className="w-5 h-5 text-amber-400" />
                <h3 className="font-display text-lg font-bold text-slate-100">Edit Task Details</h3>
              </div>

              <form id="edit-task-form" onSubmit={handleUpdateTask} className="flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Title</label>
                  <input
                    id="edit-title-input"
                    type="text"
                    required
                    value={editingTask.title}
                    onChange={(e) => setEditingTask({ ...editingTask, title: e.target.value })}
                    className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50 text-sm"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Description</label>
                  <textarea
                    id="edit-desc-textarea"
                    rows={3}
                    value={editingTask.description}
                    onChange={(e) => setEditingTask({ ...editingTask, description: e.target.value })}
                    className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50 text-sm resize-none"
                  />
                </div>

                {/* Edit Due Date & Time */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Due Date</label>
                    <input
                      id="edit-due-date-input"
                      type="date"
                      value={editingTask.dueDate || ''}
                      onChange={(e) => setEditingTask({ ...editingTask, dueDate: e.target.value || undefined })}
                      className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50 text-xs"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Due Time</label>
                    <input
                      id="edit-due-time-input"
                      type="time"
                      value={editingTask.dueTime || ''}
                      onChange={(e) => setEditingTask({ ...editingTask, dueTime: e.target.value || undefined })}
                      className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50 text-xs"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Priority</label>
                  <div className="grid grid-cols-3 gap-2 mt-1">
                    {['low', 'medium', 'high'].map((p) => {
                      const isActive = editingTask.priority === p;
                      const activeColors = {
                        low: 'border-emerald-500/50 bg-emerald-500/20 text-emerald-300 shadow-[0_0_12px_rgba(16,185,129,0.2)]',
                        medium: 'border-amber-500/50 bg-amber-500/20 text-amber-300 shadow-[0_0_12px_rgba(245,158,11,0.2)]',
                        high: 'border-rose-500/50 bg-rose-500/20 text-rose-300 shadow-[0_0_12px_rgba(239,68,68,0.2)]',
                      }[p];

                      return (
                        <button
                          id={`edit-priority-${p}-btn`}
                          key={p}
                          type="button"
                          onClick={() => setEditingTask({ ...editingTask, priority: p })}
                          className={`py-2 rounded-xl border text-xs font-bold tracking-wide uppercase transition-all cursor-pointer ${
                            isActive ? activeColors : 'border-white/5 bg-white/5 text-slate-400 hover:bg-white/10'
                          }`}
                        >
                          {p}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <button
                    id="cancel-edit-btn"
                    type="button"
                    onClick={() => setEditingTask(null)}
                    className="flex-1 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 font-semibold text-xs border border-white/10 transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    id="save-edit-btn"
                    type="submit"
                    className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold text-xs shadow-lg transition-colors cursor-pointer"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Confirmation Dialog: Delete Task */}
      <AnimatePresence>
        {deletingTaskId && (
          <div id="delete-dialog-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
            <motion.div
              id="delete-dialog-card"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="glass-panel p-6 rounded-3xl border border-white/15 max-w-sm w-full flex flex-col items-center text-center gap-4 relative"
            >
              <div className="p-4 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-full shadow-[0_0_20px_rgba(239,68,68,0.15)]">
                <ShieldAlert className="w-8 h-8" />
              </div>

              <div className="flex flex-col gap-1">
                <h4 className="font-display text-lg font-bold text-slate-100">Permanent Deletion</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Are you sure you want to delete this task? This action cannot be undone and will erase it permanently.
                </p>
              </div>

              <div className="flex items-center gap-3 w-full pt-1">
                <button
                  id="cancel-delete-btn"
                  onClick={() => setDeletingTaskId(null)}
                  className="flex-1 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 font-semibold text-xs border border-white/10 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  id="confirm-delete-btn"
                  onClick={handleConfirmDelete}
                  className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-500 hover:to-pink-500 text-white font-semibold text-xs shadow-[0_4px_12px_rgba(239,68,68,0.25)] transition-colors cursor-pointer"
                >
                  Confirm Delete
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Floating Notifications (Toasts) */}
      <div id="toast-notifications-container" className="fixed bottom-5 right-5 z-100 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
        <AnimatePresence>
          {toasts.map((toast) => {
            const colors = {
              success: {
                bg: 'bg-emerald-950/90 border-emerald-500/30 text-emerald-300 shadow-[0_4px_20px_rgba(16,185,129,0.15)]',
                icon: Check,
                iconColor: 'text-emerald-400',
              },
              error: {
                bg: 'bg-rose-950/90 border-rose-500/30 text-rose-300 shadow-[0_4px_20px_rgba(239,68,68,0.15)]',
                icon: AlertTriangle,
                iconColor: 'text-rose-400',
              },
              warning: {
                bg: 'bg-amber-950/90 border-amber-500/30 text-amber-300 shadow-[0_4px_20px_rgba(245,158,11,0.15)]',
                icon: AlertCircle,
                iconColor: 'text-amber-400',
              },
              info: {
                bg: 'bg-indigo-950/90 border-indigo-500/30 text-indigo-300 shadow-[0_4px_20px_rgba(99,102,241,0.15)]',
                icon: Info,
                iconColor: 'text-indigo-400',
              },
            }[toast.type];

            const Icon = colors.icon;

            return (
              <motion.div
                id={`toast-${toast.id}`}
                key={toast.id}
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                className={`pointer-events-auto flex items-center justify-between gap-3 px-4 py-3 rounded-2xl border backdrop-blur-md ${colors.bg}`}
              >
                <div className="flex items-center gap-2.5">
                  <div className={`p-1 bg-white/10 rounded-lg ${colors.iconColor}`}>
                    <Icon className="w-4 h-4 stroke-[2.5]" />
                  </div>
                  <span className="text-xs font-semibold">{toast.message}</span>
                </div>
                <button
                  id={`close-toast-${toast.id}`}
                  onClick={() => removeToast(toast.id)}
                  className="text-slate-400 hover:text-white cursor-pointer p-0.5 rounded-md hover:bg-white/5 transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
