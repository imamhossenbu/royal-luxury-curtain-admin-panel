/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/purity */
"use client";

import { Sidebar } from "@/components/Sidebar";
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
      <aside className="w-[260px] bg-black text-cream flex flex-col shrink-0">
        <Sidebar />
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <Topbar />
        <motion.main
          key={Math.random()}
          variants={fadeIn}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={smooth as any}
          className="flex-1 overflow-y-auto p-8"
        >
          {children}
        </motion.main>
      </div>
    </div>
  );
}
