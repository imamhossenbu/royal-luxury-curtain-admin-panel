"use client";

import { motion } from "framer-motion";
import { Pencil, Trash2, Eye, EyeOff, FileText } from "lucide-react";
import { Product } from "@/lib/api/products";
import { getImageUrl, parseSizes } from "@/lib/utils";
import Image from "next/image";

interface Props {
  product: Product;
  onEdit: (product: Product) => void;
  onDelete: (id: string) => void;
  onToggleStatus: (id: string, current: boolean) => void;
  onViewDetail: (product: Product) => void;
}

export function ProductCard({
  product,
  onEdit,
  onDelete,
  onToggleStatus,
  onViewDetail,
}: Props) {
  const sizes = parseSizes(product.sizes);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="bg-white border border-peach/20 rounded-2xl p-4 space-y-3"
    >
      <div className="flex gap-3">
        <button
          onClick={() => onViewDetail(product)}
          className="relative w-20 h-20 rounded-xl overflow-hidden bg-cream border border-peach/20 shrink-0"
        >
          {product.images?.[0] ? (
            <Image
              src={getImageUrl(product.images[0])}
              alt={product.name}
              fill
              className="object-cover"
              unoptimized
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-black/20 text-xs">
              No img
            </div>
          )}
        </button>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-sm font-bold text-black truncate">
              {product.name}
            </h3>
            <span
              className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                product.isActive
                  ? "bg-green-50 text-green-600"
                  : "bg-black/5 text-black/40"
              }`}
            >
              {product.isActive ? "Active" : "Draft"}
            </span>
          </div>
          <p className="text-lg font-bold text-orange mt-1">
            AED {product.salePrice}
          </p>
          {product.oldPrice ? (
            <p className="text-xs text-black/30 line-through">
              AED {product.oldPrice}
            </p>
          ) : null}
        </div>
      </div>

      {sizes.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {sizes.map((size, i) => (
            <span
              key={i}
              className="inline-flex items-center px-2.5 py-1 bg-cream border border-peach/30 rounded-lg text-[11px] font-semibold text-black/70"
            >
              {size}
            </span>
          ))}
        </div>
      )}

      <div className="flex items-center gap-2 pt-2 border-t border-peach/10">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => onViewDetail(product)}
          className="flex items-center justify-center p-2 rounded-xl bg-cream text-black/40 hover:bg-peach/20 hover:text-orange transition-colors"
        >
          <FileText size={14} />
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => onEdit(product)}
          className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl bg-cream text-black/70 text-xs font-semibold hover:bg-peach/20 transition-colors"
        >
          <Pencil size={13} /> Edit
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => onToggleStatus(product._id, product.isActive)}
          className="flex items-center justify-center p-2 rounded-xl bg-cream text-black/40 hover:bg-peach/20 hover:text-orange transition-colors"
        >
          {product.isActive ? <EyeOff size={14} /> : <Eye size={14} />}
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => onDelete(product._id)}
          className="flex items-center justify-center p-2 rounded-xl bg-red-50 text-red-400 hover:bg-red-100 transition-colors"
        >
          <Trash2 size={14} />
        </motion.button>
      </div>
    </motion.div>
  );
}
