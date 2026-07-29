"use client";

import { motion } from "framer-motion";
import { Pencil, Trash2 } from "lucide-react";
import { Category } from "@/lib/api/category";
import { getImageUrl } from "@/lib/utils";
import Image from "next/image";

interface Props {
  categories: Category[];
  onEdit: (cat: Category) => void;
  onDelete: (id: string) => void;
  onToggleStatus: (id: string, current: boolean) => void;
}

export function CategoryTable({
  categories,
  onEdit,
  onDelete,
  onToggleStatus,
}: Props) {
  return (
    <div className="bg-white border border-peach/20 rounded-2xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-peach/15">
              <th className="text-left text-xs font-bold text-black/40 uppercase tracking-wider px-5 py-3.5">
                Category
              </th>
              <th className="text-left text-xs font-bold text-black/40 uppercase tracking-wider px-5 py-3.5">
                Slug
              </th>
              <th className="text-left text-xs font-bold text-black/40 uppercase tracking-wider px-5 py-3.5">
                Status
              </th>
              <th className="text-right text-xs font-bold text-black/40 uppercase tracking-wider px-5 py-3.5">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {categories.map((cat, i) => (
              <motion.tr
                key={cat._id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.03 }}
                className="border-b border-peach/10 last:border-0 hover:bg-cream/50 transition-colors"
              >
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-cream border border-peach/20 shrink-0">
                      {cat.image ? (
                        <Image
                          src={getImageUrl(cat.image)}
                          alt={cat.name}
                          fill
                          className="object-cover"
                          unoptimized
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-[10px] text-black/20">
                          N/A
                        </div>
                      )}
                    </div>
                    <span className="text-sm font-semibold text-black">
                      {cat.name}
                    </span>
                  </div>
                </td>
                <td className="px-5 py-4 text-sm font-mono text-black/40">
                  {cat.slug}
                </td>
                <td className="px-5 py-4">
                  <button
                    onClick={() => onToggleStatus(cat._id, cat.isActive)}
                    className={`text-xs font-bold px-2.5 py-1 rounded-full transition-colors ${
                      cat.isActive
                        ? "bg-green-50 text-green-600 hover:bg-green-100"
                        : "bg-black/5 text-black/40 hover:bg-black/10"
                    }`}
                  >
                    {cat.isActive ? "Active" : "Draft"}
                  </button>
                </td>
                <td className="px-5 py-4">
                  <div className="flex items-center justify-end gap-1">
                    <button
                      onClick={() => onEdit(cat)}
                      className="p-2 rounded-lg hover:bg-peach/15 text-black/40 hover:text-orange transition-colors"
                    >
                      <Pencil size={15} />
                    </button>
                    <button
                      onClick={() => onDelete(cat._id)}
                      className="p-2 rounded-lg hover:bg-red-50 text-black/40 hover:text-red-500 transition-colors"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
