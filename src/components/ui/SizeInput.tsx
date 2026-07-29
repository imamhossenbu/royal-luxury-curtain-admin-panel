"use client";

import { useState, KeyboardEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface Props {
  value: string[];
  onChange: (sizes: string[]) => void;
  label?: string;
  placeholder?: string;
}

export function SizeInput({
  value,
  onChange,
  label = "Sizes",
  placeholder = "e.g. 4ft x 6ft — press Enter",
}: Props) {
  const [inputValue, setInputValue] = useState("");

  const addSize = () => {
    const trimmed = inputValue.trim();
    if (!trimmed) return;

    // prevent duplicates (case-insensitive)
    const alreadyExists = value.some(
      (s) => s.toLowerCase() === trimmed.toLowerCase(),
    );
    if (alreadyExists) {
      setInputValue("");
      return;
    }

    onChange([...value, trimmed]);
    setInputValue("");
  };

  const removeSize = (index: number) => {
    onChange(value.filter((_, i) => i !== index));
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    // Enter or comma adds a chip
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addSize();
      return;
    }

    // Backspace on empty input removes the last chip
    if (e.key === "Backspace" && inputValue === "" && value.length > 0) {
      removeSize(value.length - 1);
    }
  };

  return (
    <div className="space-y-1.5">
      <label className="text-sm font-semibold text-black/80">{label}</label>

      <div className="w-full min-h-[52px] px-3 py-2.5 bg-white border border-peach/40 rounded-xl focus-within:border-orange focus-within:ring-[3px] focus-within:ring-orange/10 transition-all flex flex-wrap items-center gap-2">
        <AnimatePresence initial={false}>
          {value.map((size, index) => (
            <motion.span
              key={`${size}-${index}`}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-cream border border-peach/30 rounded-lg text-xs font-semibold text-black/70"
            >
              {size}
              <button
                type="button"
                onClick={() => removeSize(index)}
                className="text-black/30 hover:text-red-500 transition-colors"
              >
                <X size={12} />
              </button>
            </motion.span>
          ))}
        </AnimatePresence>

        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={addSize}
          placeholder={value.length === 0 ? placeholder : "Add another..."}
          className="flex-1 min-w-[120px] outline-none text-sm placeholder:text-black/20 bg-transparent"
        />
      </div>

      <p className="text-[11px] text-black/30">
        Type a size and press Enter (or comma) to add it as a tag.
      </p>
    </div>
  );
}
