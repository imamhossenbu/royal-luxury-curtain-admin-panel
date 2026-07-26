/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import {
  Search,
  ChevronDown,
  LogOut,
  User,
  Settings,
  Moon,
} from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fadeIn, scaleIn, smooth } from "@/lib/animations";
import toast from "react-hot-toast";

export function Topbar() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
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

  const handleLogout = () => {
    toast.success("Logged out successfully!");
    setDropdownOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="h-16 bg-cream border-b border-peach/20 flex items-center justify-between px-8 sticky top-0 z-20"
    >
      {/* Search Bar */}
      <div className="relative w-[420px]">
        <Search
          className="absolute left-4 top-1/2 -translate-y-1/2 text-black/30"
          size={16}
        />
        <input
          type="text"
          placeholder="Search anything..."
          className="w-full pl-11 pr-4 py-2.5 bg-white border border-peach/30 rounded-xl text-sm focus:outline-none focus:border-orange focus:ring-[3px] focus:ring-orange/10 transition-all placeholder:text-black/25 shadow-sm"
        />
        <kbd className="absolute right-3 top-1/2 -translate-y-1/2 hidden md:flex items-center gap-0.5 px-1.5 py-0.5 bg-cream border border-peach/30 rounded-md text-[10px] font-mono text-black/30">
          <span>⌘</span>
          <span>K</span>
        </kbd>
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-2">
        {/* Theme Toggle */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="p-2.5 rounded-xl hover:bg-peach/15 text-black/50 hover:text-black transition-colors"
        >
          <Moon size={18} />
        </motion.button>

        {/* Divider */}
        <div className="w-px h-6 bg-peach/30 mx-1" />

        {/* Profile Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-3 pl-2 pr-3 py-1.5 rounded-xl hover:bg-peach/10 transition-colors"
          >
            <div className="w-8 h-8 bg-orange rounded-lg flex items-center justify-center text-black font-bold text-xs">
              AD
            </div>
            <div className="hidden md:block text-left">
              <p className="text-sm font-semibold text-black leading-tight">
                Admin User
              </p>
              <p className="text-[11px] text-black/40 leading-tight">
                Super Admin
              </p>
            </div>
            <motion.div
              animate={{ rotate: dropdownOpen ? 180 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <ChevronDown size={14} className="text-black/40" />
            </motion.div>
          </motion.button>

          <AnimatePresence>
            {dropdownOpen && (
              <motion.div
                variants={scaleIn}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={smooth as any}
                className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl border border-peach/30 shadow-xl shadow-black/5 overflow-hidden z-50"
              >
                <div className="p-4 border-b border-peach/15">
                  <p className="text-sm font-semibold text-black">Admin User</p>
                  <p className="text-xs text-black/40 mt-0.5">
                    admin@company.com
                  </p>
                </div>
                <div className="p-2">
                  <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-black/70 hover:bg-cream hover:text-black transition-colors">
                    <User size={16} />
                    Profile
                  </button>
                  <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-black/70 hover:bg-cream hover:text-black transition-colors">
                    <Settings size={16} />
                    Settings
                  </button>
                </div>
                <div className="p-2 border-t border-peach/15">
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-red-500 hover:bg-red-50 transition-colors"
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
    </motion.header>
  );
}
