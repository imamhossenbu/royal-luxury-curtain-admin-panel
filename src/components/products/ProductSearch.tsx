"use client";

import { Fragment } from "react";
import { Search, Plus, SlidersHorizontal, X } from "lucide-react";
import { motion } from "framer-motion";
import { CategoryTreeNode } from "@/lib/api/category";

interface Props {
  value: string;
  onChange: (val: string) => void;
  categoryId: string;
  onCategoryChange: (id: string) => void;
  categoryTree: CategoryTreeNode[];
  onAdd: () => void;
  resultCount: number;
}

export function ProductSearch({
  value,
  onChange,
  categoryId,
  onCategoryChange,
  categoryTree,
  onAdd,
  resultCount,
}: Props) {
  const hasActiveFilter = value || categoryId;

  return (
    <div className="space-y-3">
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
            placeholder="Search products..."
            className="w-full pl-10 pr-4 py-3 bg-white border border-peach/30 rounded-xl text-sm focus:outline-none focus:border-orange focus:ring-[3px] focus:ring-orange/10 transition-all placeholder:text-black/20"
          />
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs text-black/40 hidden sm:inline">
            {resultCount} products
          </span>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={onAdd}
            className="flex items-center gap-2 px-5 py-3 bg-orange text-black font-bold rounded-xl text-sm shadow-lg shadow-orange/20 hover:bg-orange-dark transition-colors shrink-0"
          >
            <Plus size={16} strokeWidth={2.5} />
            Add Product
          </motion.button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex items-center gap-3 overflow-x-auto pb-1">
        <div className="flex items-center gap-2 text-black/40 shrink-0">
          <SlidersHorizontal size={14} />
          <span className="text-xs font-semibold">Category:</span>
        </div>

        <select
          value={categoryId}
          onChange={(e) => onCategoryChange(e.target.value)}
          className="px-3 py-2.5 bg-white border border-peach/30 rounded-xl text-sm text-black/70 focus:outline-none focus:border-orange min-w-[180px]"
        >
          <option value="">All Categories</option>
          {categoryTree.map((parent) => (
            <Fragment key={parent._id}>
              <option value={parent._id} className="font-bold">
                {parent.name}
              </option>
              {parent.subCategories.map((sub) => (
                <option key={sub._id} value={sub._id}>
                  &nbsp;&nbsp;&nbsp;— {sub.name}
                </option>
              ))}
            </Fragment>
          ))}
        </select>

        {hasActiveFilter && (
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={() => {
              onChange("");
              onCategoryChange("");
            }}
            className="flex items-center gap-1 px-3 py-2 bg-black/5 text-black/50 rounded-xl text-xs font-semibold hover:bg-red-50 hover:text-red-500 transition-colors shrink-0"
          >
            <X size={12} />
            Clear
          </motion.button>
        )}
      </div>
    </div>
  );
}
