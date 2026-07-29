"use client";

import { CategoryTreeNode } from "@/lib/api/category";
import { Filter } from "lucide-react";

interface Props {
  tree: CategoryTreeNode[];
  value: string;
  onChange: (categoryId: string) => void;
}

export function CategoryFilter({ tree, value, onChange }: Props) {
  return (
    <div className="relative">
      <Filter
        size={14}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-black/30 pointer-events-none"
      />
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="pl-9 pr-8 py-2.5 bg-white border border-peach/40 rounded-xl text-sm font-medium text-black/70 focus:outline-none focus:border-orange focus:ring-[3px] focus:ring-orange/10 transition-all appearance-none cursor-pointer"
      >
        <option value="">All Categories</option>
        {tree.map((parent) => (
          <optgroup key={parent._id} label={parent.name}>
            <option value={parent._id}>{parent.name} (all)</option>
            {parent.subCategories.map((sub) => (
              <option key={sub._id} value={sub._id}>
                — {sub.name}
              </option>
            ))}
          </optgroup>
        ))}
      </select>
    </div>
  );
}
