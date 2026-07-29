"use client";

import { useState, useRef } from "react";
import { Upload, X } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import { getImageUrl } from "@/lib/utils";

interface Props {
  images: FileList | null;
  onChange: (files: FileList | null) => void;
  existingImages?: string[];
  onRemoveExisting?: (index: number) => void;
}

export function ImageUpload({
  images,
  onChange,
  existingImages = [],
  onRemoveExisting,
}: Props) {
  const [previews, setPreviews] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    onChange(files);
    const newPreviews = Array.from(files).map((file) =>
      URL.createObjectURL(file),
    );
    setPreviews(newPreviews);
  };

  const clearFiles = () => {
    onChange(null);
    setPreviews([]);
    if (inputRef.current) inputRef.current.value = "";
  };

  // existingImages = backend URLs (full Cloudinary URLs)
  // previews = blob URLs from newly selected files
  const allPreviews = [...existingImages, ...previews];

  return (
    <div className="space-y-3">
      <label className="text-sm font-semibold text-black/80">
        Product Images
      </label>

      <input
        ref={inputRef}
        type="file"
        multiple
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      {allPreviews.length === 0 ? (
        <motion.button
          whileTap={{ scale: 0.98 }}
          type="button"
          onClick={() => inputRef.current?.click()}
          className="w-full py-8 border-2 border-dashed border-peach/40 rounded-xl flex flex-col items-center gap-2 text-black/40 hover:border-orange hover:text-orange transition-colors bg-white"
        >
          <Upload size={24} />
          <span className="text-sm font-medium">Click to upload images</span>
        </motion.button>
      ) : (
        <div className="grid grid-cols-3 gap-3">
          {allPreviews.map((src, i) => (
            <div
              key={`${src}-${i}`}
              className="relative aspect-square rounded-xl overflow-hidden border border-peach/20 bg-white"
            >
              <Image
                src={getImageUrl(src)}
                alt="Preview"
                fill
                className="object-cover"
                unoptimized
              />
              <button
                type="button"
                onClick={() => {
                  if (i < existingImages.length && onRemoveExisting) {
                    onRemoveExisting(i);
                  } else {
                    // It's a new preview, clear all new files
                    clearFiles();
                  }
                }}
                className="absolute top-1 right-1 p-1 bg-black/50 text-white rounded-lg hover:bg-red-500 transition-colors"
              >
                <X size={12} />
              </button>
            </div>
          ))}
          <motion.button
            whileTap={{ scale: 0.95 }}
            type="button"
            onClick={() => inputRef.current?.click()}
            className="aspect-square rounded-xl border-2 border-dashed border-peach/40 flex items-center justify-center text-black/30 hover:border-orange hover:text-orange transition-colors bg-white"
          >
            <Upload size={20} />
          </motion.button>
        </div>
      )}
    </div>
  );
}
