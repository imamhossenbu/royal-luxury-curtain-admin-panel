/* eslint-disable react-hooks/purity */
"use client";

import { Navigation } from "@/components/Navigation";
import { Topbar } from "@/components/Topbar";
import { motion } from "framer-motion";
import { fadeIn, smooth } from "@/lib/animations";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen bg-cream overflow-hidden">
      <Navigation />

      <div className="flex-1 flex flex-col min-w-0 h-screen">
        <Topbar />
        <motion.main
          key={Math.random()}
          variants={fadeIn}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{
            ...smooth,
            ease: [0.2, 0.8, 0.2, 1] as [number, number, number, number],
          }}
          className="flex-1 overflow-y-auto p-4 md:p-8 pb-24 md:pb-8"
        >
          {children}
        </motion.main>
      </div>
    </div>
  );
}
