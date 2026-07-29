"use client";

import { motion } from "framer-motion";
import { AlertTriangle } from "lucide-react";
import { SubmitButton } from "@/components/ui/SubmitButton";

interface Props {
  productName: string;
  onConfirm: () => Promise<void>;
  onCancel: () => void;
  loading: boolean;
}

export function DeleteConfirm({
  productName,
  onConfirm,
  onCancel,
  loading,
}: Props) {
  return (
    <div className="text-center space-y-5 py-2">
      <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto">
        <AlertTriangle className="text-red-500" size={28} />
      </div>
      <div>
        <h3 className="text-lg font-bold text-black">Delete Product?</h3>
        <p className="text-sm text-black/50 mt-1">
          Are you sure you want to delete{" "}
          <span className="font-semibold text-black">{productName}</span>? This
          action cannot be undone.
        </p>
      </div>
      <div className="flex gap-3 pt-2">
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={onCancel}
          className="flex-1 py-3 bg-cream text-black font-semibold rounded-xl border border-peach/30 hover:bg-peach/10 transition-colors text-sm"
        >
          Cancel
        </motion.button>
        <div className="flex-1">
          <SubmitButton loading={loading}>Delete</SubmitButton>
        </div>
      </div>
    </div>
  );
}
