/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { motion } from "framer-motion";
import { Pencil, Trash2 } from "lucide-react";
import { Product } from "@/lib/api/products";
import { getImageUrl, parseSizes } from "@/lib/utils";
import Image from "next/image";

interface Props {
  products: Product[];
  onEdit: (product: Product) => void;
  onDelete: (id: string) => void;
  onToggleStatus: (id: string, current: boolean) => void;
}

export function ProductTable({
  products,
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
                Product
              </th>
              <th className="text-left text-xs font-bold text-black/40 uppercase tracking-wider px-5 py-3.5">
                Category
              </th>
              <th className="text-left text-xs font-bold text-black/40 uppercase tracking-wider px-5 py-3.5">
                Price
              </th>
              <th className="text-left text-xs font-bold text-black/40 uppercase tracking-wider px-5 py-3.5">
                Sizes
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
            {products.map((product, i) => {
              const sizes = parseSizes(product.sizes);
              return (
                <motion.tr
                  key={product._id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.03 }}
                  className="border-b border-peach/10 last:border-0 hover:bg-cream/50 transition-colors"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-cream border border-peach/20 shrink-0">
                        {product.images?.[0] ? (
                          <Image
                            src={getImageUrl(product.images[0])}
                            alt={product.name}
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
                      <div className="min-w-0">
                        <span className="text-sm font-semibold text-black truncate max-w-[180px] block">
                          {product.name}
                        </span>
                        {product.isFeatured && (
                          <span className="text-[10px] font-bold text-orange bg-orange/10 px-1.5 py-0.5 rounded">
                            Featured
                          </span>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-sm text-black/50">
                    {typeof product.category === "string"
                      ? product.category
                      : (product.category as any)?.name || "—"}
                  </td>
                  <td className="px-5 py-4">
                    <div className="text-sm font-bold text-black">
                      AED {product.salePrice}
                    </div>
                    {product.oldPrice ? (
                      <div className="text-xs text-black/30 line-through">
                        AED {product.oldPrice}
                      </div>
                    ) : null}
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex flex-wrap gap-1.5 max-w-[200px]">
                      {sizes.length > 0 ? (
                        sizes.map((size, idx) => (
                          <span
                            key={idx}
                            className="inline-flex items-center px-2 py-0.5 bg-cream border border-peach/30 rounded-lg text-[11px] font-semibold text-black/70"
                          >
                            {size}
                          </span>
                        ))
                      ) : (
                        <span className="text-sm text-black/30">—</span>
                      )}
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <button
                      onClick={() =>
                        onToggleStatus(product._id, product.isActive)
                      }
                      className={`text-xs font-bold px-2.5 py-1 rounded-full transition-colors ${
                        product.isActive
                          ? "bg-green-50 text-green-600 hover:bg-green-100"
                          : "bg-black/5 text-black/40 hover:bg-black/10"
                      }`}
                    >
                      {product.isActive ? "Active" : "Draft"}
                    </button>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => onEdit(product)}
                        className="p-2 rounded-lg hover:bg-peach/15 text-black/40 hover:text-orange transition-colors"
                      >
                        <Pencil size={15} />
                      </button>
                      <button
                        onClick={() => onDelete(product._id)}
                        className="p-2 rounded-lg hover:bg-red-50 text-black/40 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
