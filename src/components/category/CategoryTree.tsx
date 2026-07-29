"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  Pencil,
  Eye,
  EyeOff,
  CornerDownRight,
} from "lucide-react";
import Image from "next/image";
import { Category, CategoryTreeNode } from "@/lib/api/category";
import { getImageUrl } from "@/lib/utils";

interface Props {
  tree: CategoryTreeNode[];
  onEdit: (cat: Category) => void;
  onToggleStatus: (id: string, current: boolean) => void;
}

export function CategoryTree({ tree, onEdit, onToggleStatus }: Props) {
  // Expanded by default so subcategories aren't hidden on first load —
  // collapse individual parents as needed.
  const [collapsed, setCollapsed] = useState<Set<string>>(new Set());

  const toggleExpand = (id: string) => {
    setCollapsed((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="bg-white border border-peach/20 rounded-2xl overflow-hidden divide-y divide-peach/10">
      {tree.map((parent) => {
        const isCollapsed = collapsed.has(parent._id);
        const hasChildren = parent.subCategories.length > 0;

        return (
          <div key={parent._id}>
            {/* Parent row */}
            <div
              className="flex items-center gap-3 px-4 py-3.5 hover:bg-cream/50 transition-colors cursor-pointer"
              onClick={() => hasChildren && toggleExpand(parent._id)}
            >
              <motion.div
                animate={{ rotate: hasChildren && !isCollapsed ? 0 : -90 }}
                transition={{ duration: 0.15 }}
                className={hasChildren ? "text-black/40" : "text-transparent"}
              >
                <ChevronDown size={16} />
              </motion.div>

              <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-cream border border-peach/20 shrink-0">
                {parent.image ? (
                  <Image
                    src={getImageUrl(parent.image)}
                    alt={parent.name}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-[9px] text-black/20">
                    N/A
                  </div>
                )}
              </div>

              <div className="flex-1 min-w-0">
                <span className="text-sm font-bold text-black">
                  {parent.name}
                </span>
                {hasChildren && (
                  <span className="ml-2 text-[11px] font-semibold text-black/30">
                    {parent.subCategories.length} sub
                    {parent.subCategories.length > 1
                      ? "categories"
                      : "category"}
                  </span>
                )}
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleStatus(parent._id, parent.isActive);
                }}
                className={`text-xs font-bold px-2.5 py-1 rounded-full transition-colors shrink-0 ${
                  parent.isActive
                    ? "bg-green-50 text-green-600 hover:bg-green-100"
                    : "bg-black/5 text-black/40 hover:bg-black/10"
                }`}
              >
                {parent.isActive ? "Active" : "Draft"}
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onEdit(parent);
                }}
                className="p-2 rounded-lg hover:bg-peach/15 text-black/40 hover:text-orange transition-colors shrink-0"
              >
                <Pencil size={15} />
              </button>
            </div>

            {/* Subcategory rows */}
            <AnimatePresence initial={false}>
              {hasChildren && !isCollapsed && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden bg-cream/30"
                >
                  {parent.subCategories.map((sub) => (
                    <div
                      key={sub._id}
                      className="flex items-center gap-3 pl-11 pr-4 py-3 border-t border-peach/10"
                    >
                      <CornerDownRight
                        size={13}
                        className="text-black/20 shrink-0"
                      />

                      <div className="relative w-8 h-8 rounded-lg overflow-hidden bg-white border border-peach/20 shrink-0">
                        {sub.image ? (
                          <Image
                            src={getImageUrl(sub.image)}
                            alt={sub.name}
                            fill
                            className="object-cover"
                            unoptimized
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-[8px] text-black/20">
                            N/A
                          </div>
                        )}
                      </div>

                      <span className="flex-1 min-w-0 text-sm font-medium text-black/70 truncate">
                        {sub.name}
                      </span>

                      <button
                        onClick={() => onToggleStatus(sub._id, sub.isActive)}
                        className={`text-[11px] font-bold px-2 py-0.5 rounded-full transition-colors shrink-0 ${
                          sub.isActive
                            ? "bg-green-50 text-green-600 hover:bg-green-100"
                            : "bg-black/5 text-black/40 hover:bg-black/10"
                        }`}
                      >
                        {sub.isActive ? "Active" : "Draft"}
                      </button>

                      <button
                        onClick={() => onEdit(sub)}
                        className="p-1.5 rounded-lg hover:bg-peach/15 text-black/40 hover:text-orange transition-colors shrink-0"
                      >
                        <Pencil size={13} />
                      </button>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
