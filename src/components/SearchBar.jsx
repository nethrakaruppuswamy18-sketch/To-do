import React from 'react';
import { Search, X } from 'lucide-react';
import { motion } from 'motion/react';

export default function SearchBar({ searchQuery, setSearchQuery }) {
  return (
    <motion.div
      id="search-bar-wrapper"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className="w-full relative group"
    >
      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
        <Search className="w-5 h-5 text-slate-400 group-focus-within:text-violet-400 transition-colors" />
      </div>
      <input
        id="search-tasks-input"
        type="text"
        placeholder="Search tasks by title..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="w-full pl-11 pr-12 py-3.5 bg-white/5 border border-white/10 rounded-2xl text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500/50 transition-all font-sans text-sm shadow-inner dark:bg-black/20"
      />
      {searchQuery && (
        <button
          id="clear-search-btn"
          type="button"
          onClick={() => setSearchQuery('')}
          className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-100 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4 bg-white/10 rounded-full p-0.5 hover:bg-white/20" />
        </button>
      )}
    </motion.div>
  );
}
