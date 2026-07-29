"use client";

import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";

interface Props {
  children: React.ReactNode;
  loading?: boolean;
}

export function SubmitButton({ children, loading }: Props) {
  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      disabled={loading}
      type="submit"
      className="w-full py-3.5 bg-orange text-black font-bold rounded-xl hover:bg-orange-dark transition-colors disabled:opacity-60 flex items-center justify-center gap-2 text-sm shadow-lg shadow-orange/20"
    >
      {loading && <Loader2 size={16} className="animate-spin" />}
      {children}
    </motion.button>
  );
}
