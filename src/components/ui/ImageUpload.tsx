"use client";

import { useRef } from "react";
import { Upload, X } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import { getImageUrl } from "@/lib/utils";

interface Props {
  newImages: File[];
  onChangeNewImages: (files: File[]) => void;
  existingImages: string[]; // Cloudinary URLs currently kept
  onRemoveExisting: (index: number) => void;
}

export function ImageUpload({
  newImages,
  onChangeNewImages,
  existingImages,
  onRemoveExisting,
}: Props) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    // Append newly picked files to whatever was already selected, instead
    // of replacing — so selecting images in two batches doesn't wipe the
    // first batch.
    onChangeNewImages([...newImages, ...Array.from(files)]);

    // Reset the input so picking the same file again still fires onChange
    if (inputRef.current) inputRef.current.value = "";
  };

  const removeNewImage = (index: number) => {
    onChangeNewImages(newImages.filter((_, i) => i !== index));
  };

  const totalCount = existingImages.length + newImages.length;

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

      {totalCount === 0 ? (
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
          {/* Existing (already-uploaded, Cloudinary) images */}
          {existingImages.map((src, i) => (
            <div
              key={`existing-${src}`}
              className="relative aspect-square rounded-xl overflow-hidden border border-peach/20 bg-white"
            >
              <Image
                src={getImageUrl(src)}
                alt="Existing product image"
                fill
                className="object-cover"
                unoptimized
              />
              <button
                type="button"
                onClick={() => onRemoveExisting(i)}
                className="absolute top-1 right-1 p-1 bg-black/50 text-white rounded-lg hover:bg-red-500 transition-colors"
              >
                <X size={12} />
              </button>
            </div>
          ))}

          {/* Newly picked (not yet uploaded) files */}
          {newImages.map((file, i) => (
            <div
              key={`new-${file.name}-${file.lastModified}-${i}`}
              className="relative aspect-square rounded-xl overflow-hidden border border-peach/20 bg-white"
            >
              <Image
                src={URL.createObjectURL(file)}
                alt="New image preview"
                fill
                className="object-cover"
                unoptimized
              />
              <button
                type="button"
                onClick={() => removeNewImage(i)}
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
