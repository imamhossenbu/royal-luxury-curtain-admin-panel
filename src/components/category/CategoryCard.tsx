"use client";

import { motion } from "framer-motion";
import { Pencil, Trash2, Eye, EyeOff } from "lucide-react";
import { Category } from "@/lib/api/category";
import { getImageUrl } from "@/lib/utils";
import Image from "next/image";

interface Props {
  category: Category;
  onEdit: (cat: Category) => void;
  onDelete: (id: string) => void;
  onToggleStatus: (id: string, current: boolean) => void;
}

export function CategoryCard({
  category,
  onEdit,
  onDelete,
  onToggleStatus,
}: Props) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="bg-white border border-peach/20 rounded-2xl overflow-hidden"
    >
      <div className="relative w-full aspect-[16/9] bg-cream">
        {category.image ? (
          <Image
            src={getImageUrl(category.image)}
            alt={category.name}
            fill
            className="object-cover"
            unoptimized
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-black/20 text-sm font-bold">
            NO IMAGE
          </div>
        )}
        <span
          className={`absolute top-3 right-3 text-[10px] font-bold px-2.5 py-1 rounded-full ${
            category.isActive
              ? "bg-green-50 text-green-600"
              : "bg-black/10 text-black/50"
          }`}
        >
          {category.isActive ? "Active" : "Draft"}
        </span>
      </div>

      <div className="p-4 space-y-3">
        <div>
          <h3 className="text-base font-bold text-black">{category.name}</h3>
          <p className="text-xs text-black/40 mt-0.5 font-mono truncate">
            {category.slug}
          </p>
        </div>

        <div className="flex items-center gap-2 pt-2 border-t border-peach/10">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => onEdit(category)}
            className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl bg-cream text-black/70 text-xs font-semibold hover:bg-peach/20 transition-colors"
          >
            <Pencil size={13} />
            Edit
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => onToggleStatus(category._id, category.isActive)}
            className="flex items-center justify-center p-2 rounded-xl bg-cream text-black/40 hover:bg-peach/20 hover:text-orange transition-colors"
          >
            {category.isActive ? <EyeOff size={14} /> : <Eye size={14} />}
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => onDelete(category._id)}
            className="flex items-center justify-center p-2 rounded-xl bg-red-50 text-red-400 hover:bg-red-100 transition-colors"
          >
            <Trash2 size={14} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
