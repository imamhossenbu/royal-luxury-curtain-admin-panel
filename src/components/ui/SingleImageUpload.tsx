/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useRef, useState, useEffect } from "react";
import { Upload, X } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import { getImageUrl } from "@/lib/utils";

interface Props {
  file: File | null;
  onChange: (file: File | null) => void;
  existingImage?: string;
  onRemoveExisting?: () => void;
}

export function SingleImageUpload({
  file,
  onChange,
  existingImage,
  onRemoveExisting,
}: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);

  // Reset preview when external file changes to null
  useEffect(() => {
    if (!file && preview) {
      URL.revokeObjectURL(preview);
      setPreview(null);
    }
  }, [file]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (!selected) return;
    onChange(selected);
    setPreview(URL.createObjectURL(selected));
    if (inputRef.current) inputRef.current.value = "";
  };

  const handleRemove = () => {
    onChange(null);
    if (preview) URL.revokeObjectURL(preview);
    setPreview(null);
    onRemoveExisting?.();
  };

  const displayUrl =
    preview || (existingImage ? getImageUrl(existingImage) : null);

  return (
    <div className="space-y-2">
      <label className="text-sm font-semibold text-black/80">
        Category Image{" "}
        <span className="text-black/30 font-normal">(optional)</span>
      </label>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/jpg"
        onChange={handleChange}
        className="hidden"
      />

      {!displayUrl ? (
        <motion.button
          whileTap={{ scale: 0.98 }}
          type="button"
          onClick={() => inputRef.current?.click()}
          className="w-full py-6 border-2 border-dashed border-peach/40 rounded-xl flex flex-col items-center gap-2 text-black/40 hover:border-orange hover:text-orange transition-colors bg-white"
        >
          <Upload size={20} />
          <span className="text-sm font-medium">Click to upload image</span>
        </motion.button>
      ) : (
        <div className="relative w-full aspect-[16/9] max-h-[160px] rounded-xl overflow-hidden border border-peach/20 bg-white">
          <Image
            src={displayUrl}
            alt="Category"
            fill
            className="object-cover"
            unoptimized
          />
          <button
            type="button"
            onClick={handleRemove}
            className="absolute top-2 right-2 p-1.5 bg-black/50 text-white rounded-lg hover:bg-red-500 transition-colors"
          >
            <X size={14} />
          </button>
        </div>
      )}
    </div>
  );
}
