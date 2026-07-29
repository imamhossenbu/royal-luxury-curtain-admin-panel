"use client";

import { Search, Plus } from "lucide-react";
import { motion } from "framer-motion";

interface Props {
  value: string;
  onChange: (val: string) => void;
  onAdd: () => void;
  resultCount: number;
}

export function CategorySearch({ value, onChange, onAdd, resultCount }: Props) {
  return (
    <div className="flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
      <div className="relative flex-1 max-w-md">
        <Search
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-black/25"
          size={16}
        />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search categories..."
          className="w-full pl-10 pr-4 py-3 bg-white border border-peach/30 rounded-xl text-sm focus:outline-none focus:border-orange focus:ring-[3px] focus:ring-orange/10 transition-all placeholder:text-black/20"
        />
      </div>

      <div className="flex items-center gap-3">
        <span className="text-xs text-black/40 hidden sm:inline">
          {resultCount} categories
        </span>
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={onAdd}
          className="flex items-center gap-2 px-5 py-3 bg-orange text-black font-bold rounded-xl text-sm shadow-lg shadow-orange/20 hover:bg-orange-dark transition-colors"
        >
          <Plus size={16} strokeWidth={2.5} />
          Add Category
        </motion.button>
      </div>
    </div>
  );
}
