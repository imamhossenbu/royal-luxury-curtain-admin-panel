"use client";

import { Search, ChevronDown, LogOut, User, Settings } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { scaleIn, smooth } from "@/lib/animations";
import { useAuth } from "@/context/AuthProvider";
import { getImageUrl } from "@/lib/utils";
import Link from "next/link";

function Avatar({ size }: { size: "sm" | "md" }) {
  const { admin } = useAuth();
  const dimension = size === "sm" ? 32 : 40;

  if (admin?.image) {
    return (
      <div
        className="relative rounded-full overflow-hidden shrink-0 border border-peach/30"
        style={{ width: dimension, height: dimension }}
      >
        <Image
          src={getImageUrl(admin.image)}
          alt={admin.name || "Admin"}
          fill
          className="object-cover"
          unoptimized
        />
      </div>
    );
  }

  return (
    <div
      className="bg-orange rounded-full flex items-center justify-center text-black font-bold text-xs shrink-0"
      style={{ width: dimension, height: dimension }}
    >
      {admin?.name?.[0] || "A"}
    </div>
  );
}

export function Topbar() {
  const { admin, logout } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <motion.header
      initial={{ y: -10, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="h-14 md:h-16 bg-cream border-b border-peach/20 flex items-center justify-between px-4 md:px-8 sticky top-0 z-20"
    >
      <div className="relative w-full max-w-[380px] hidden md:block">
        <Search
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-black/25"
          size={16}
        />
        <input
          type="text"
          placeholder="Search anything..."
          className="w-full pl-10 pr-4 py-2 bg-white border border-peach/30 rounded-xl text-sm focus:outline-none focus:border-orange focus:ring-2 focus:ring-orange/10 placeholder:text-black/20"
        />
      </div>

      <div className="md:hidden">
        <h1 className="text-lg font-bold text-black">Admin</h1>
      </div>

      <div className="flex items-center gap-2">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setSearchOpen(!searchOpen)}
          className="md:hidden p-2.5 rounded-xl text-black/50 hover:bg-peach/15"
        >
          <Search size={20} />
        </motion.button>

        <div className="relative" ref={dropdownRef}>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-full hover:bg-peach/10 transition-colors"
          >
            <Avatar size="sm" />
            <div className="hidden md:block text-left">
              <p className="text-xs font-bold text-black leading-tight">
                {admin?.name || "Admin"}
              </p>
              <p className="text-[10px] text-black/40 leading-tight">
                {admin?.email || ""}
              </p>
            </div>
            <motion.div
              animate={{ rotate: dropdownOpen ? 180 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <ChevronDown
                size={14}
                className="hidden md:block text-black/30"
              />
            </motion.div>
          </motion.button>

          <AnimatePresence>
            {dropdownOpen && (
              <motion.div
                variants={scaleIn}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.2 }}
                className="absolute right-0 top-full mt-2 w-52 bg-white rounded-2xl border border-peach/25 shadow-xl shadow-black/5 overflow-hidden z-50"
              >
                <div className="p-4 border-b border-peach/15 flex items-center gap-3">
                  <Avatar size="md" />
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-black truncate">
                      {admin?.name}
                    </p>
                    <p className="text-xs text-black/35 mt-0.5 truncate">
                      {admin?.email}
                    </p>
                  </div>
                </div>
                <div className="p-2">
                  <Link href="/profile" onClick={() => setDropdownOpen(false)}>
                    <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-black/60 hover:bg-cream hover:text-black transition-colors text-left">
                      <User size={16} />
                      Profile
                    </button>
                  </Link>
                  <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-black/60 hover:bg-cream hover:text-black transition-colors">
                    <Settings size={16} />
                    Settings
                  </button>
                </div>
                <div className="p-2 border-t border-peach/15">
                  <button
                    onClick={logout}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-red-500 hover:bg-red-50 transition-colors font-medium"
                  >
                    <LogOut size={16} />
                    Logout
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute left-0 right-0 top-full bg-cream border-b border-peach/20 p-3 md:hidden"
          >
            <div className="relative">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-black/25"
                size={16}
              />
              <input
                autoFocus
                type="text"
                placeholder="Search..."
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-peach/30 rounded-xl text-sm focus:outline-none focus:border-orange"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
