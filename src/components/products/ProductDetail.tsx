/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { motion } from "framer-motion";
import { X, Layers, Box, Phone, Calendar, Link2, Film } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { Product } from "@/lib/api/products";
import { getImageUrl, parseSizes } from "@/lib/utils";
import Image from "next/image";
import { useState } from "react";

interface Props {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ProductDetail({ product, isOpen, onClose }: Props) {
  const [activeImage, setActiveImage] = useState(0);
  if (!product) return null;

  const sizes = parseSizes(product.sizes);
  const allImages = product.images || [];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Product Details"
      maxWidth="max-w-2xl"
    >
      <div className="space-y-5">
        {/* Image Gallery */}
        {allImages.length > 0 && (
          <div className="space-y-3">
            <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-cream border border-peach/20">
              <Image
                src={getImageUrl(allImages[activeImage])}
                alt={product.name}
                fill
                className="object-cover"
                unoptimized
              />
              {product.isFeatured && (
                <span className="absolute top-3 left-3 bg-orange text-black text-[10px] font-bold px-2.5 py-1 rounded-full">
                  FEATURED
                </span>
              )}
              <span
                className={`absolute top-3 right-3 text-[10px] font-bold px-2.5 py-1 rounded-full ${
                  product.isActive
                    ? "bg-green-50 text-green-600"
                    : "bg-black/10 text-black/50"
                }`}
              >
                {product.isActive ? "ACTIVE" : "DRAFT"}
              </span>
            </div>
            {allImages.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1">
                {allImages.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`relative w-16 h-16 rounded-xl overflow-hidden border-2 shrink-0 transition-all ${
                      i === activeImage ? "border-orange" : "border-peach/20"
                    }`}
                  >
                    <Image
                      src={getImageUrl(img)}
                      alt={`Thumb ${i + 1}`}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Video */}
        {product.video && (
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-black/40 uppercase tracking-wider flex items-center gap-1.5">
              <Film size={12} />
              Product Video
            </h4>
            <div className="rounded-xl overflow-hidden border border-peach/20 bg-black">
              <video
                src={getImageUrl(product.video)}
                controls
                className="w-full aspect-video"
              />
            </div>
          </div>
        )}

        {/* Title & Price */}
        <div>
          <h2 className="text-xl font-bold text-black">{product.name}</h2>
          <div className="flex items-center gap-3 mt-2">
            <span className="text-2xl font-bold text-orange">
              AED {product.salePrice}
            </span>
            {product.oldPrice && product.oldPrice > 0 && (
              <span className="text-base text-black/30 line-through">
                AED {product.oldPrice}
              </span>
            )}
          </div>
        </div>

        {/* Description */}
        <div className="bg-white border border-peach/20 rounded-xl p-4">
          <h4 className="text-xs font-bold text-black/40 uppercase tracking-wider mb-2">
            Description
          </h4>
          <p className="text-sm text-black/70 leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white border border-peach/20 rounded-xl p-4 space-y-1">
            <div className="flex items-center gap-1.5 text-black/40">
              <Layers size={13} />
              <span className="text-[11px] font-bold uppercase tracking-wider">
                Category
              </span>
            </div>
            <p className="text-sm font-semibold text-black">
              {typeof product.category === "string"
                ? product.category
                : (product.category as any)?.name || "—"}
            </p>
          </div>

          <div className="bg-white border border-peach/20 rounded-xl p-4 space-y-1">
            <div className="flex items-center gap-1.5 text-black/40">
              <Box size={13} />
              <span className="text-[11px] font-bold uppercase tracking-wider">
                Sizes
              </span>
            </div>
            <div className="flex flex-wrap gap-1 mt-1">
              {sizes.length > 0 ? (
                sizes.map((s, i) => (
                  <span
                    key={i}
                    className="px-2 py-0.5 bg-cream border border-peach/30 rounded-md text-[11px] font-semibold text-black/70"
                  >
                    {s}
                  </span>
                ))
              ) : (
                <span className="text-sm text-black/30">No sizes</span>
              )}
            </div>
          </div>

          {product.whatsappNumber && (
            <div className="bg-white border border-peach/20 rounded-xl p-4 space-y-1">
              <div className="flex items-center gap-1.5 text-black/40">
                <Phone size={13} />
                <span className="text-[11px] font-bold uppercase tracking-wider">
                  WhatsApp
                </span>
              </div>
              <p className="text-sm font-semibold text-black">
                {product.whatsappNumber}
              </p>
            </div>
          )}

          <div className="bg-white border border-peach/20 rounded-xl p-4 space-y-1">
            <div className="flex items-center gap-1.5 text-black/40">
              <Link2 size={13} />
              <span className="text-[11px] font-bold uppercase tracking-wider">
                Slug
              </span>
            </div>
            <p className="text-sm font-mono text-black/60 truncate">
              {product.slug}
            </p>
          </div>
        </div>

        {/* Dates */}
        <div className="flex items-center gap-4 text-[11px] text-black/40">
          <span className="flex items-center gap-1">
            <Calendar size={11} />
            Created: {new Date(product.createdAt).toLocaleDateString()}
          </span>
          <span className="flex items-center gap-1">
            <Calendar size={11} />
            Updated: {new Date(product.updatedAt).toLocaleDateString()}
          </span>
        </div>
      </div>
    </Modal>
  );
}
