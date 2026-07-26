"use client";

import {
  LayoutDashboard,
  Users,
  Settings,
  BarChart3,
  Package,
  FileText,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, type Transition } from "framer-motion";
import { staggerContainer, fadeInUp, bounce } from "@/lib/animations";

// cast bounce to framer-motion's Transition type to satisfy TS
const bounceTransition = bounce as unknown as Transition;

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
  { icon: BarChart3, label: "Analytics", href: "/analytics" },
  { icon: Users, label: "Users", href: "/users" },
  { icon: Package, label: "Products", href: "/products" },
  { icon: FileText, label: "Orders", href: "/orders" },
  { icon: Settings, label: "Settings", href: "/settings" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <motion.div
      variants={staggerContainer}
      initial="initial"
      animate="animate"
      className="flex flex-col h-full"
    >
      {/* Logo */}
      <motion.div variants={fadeInUp} className="px-6 py-7">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-orange rounded-xl flex items-center justify-center">
            <span className="text-black font-bold text-lg">A</span>
          </div>
          <div>
            <h1 className="text-xl font-bold text-cream tracking-tight leading-none">
              Admin
            </h1>
            <p className="text-xs text-peach mt-0.5">Panel v1.0</p>
          </div>
        </div>
      </motion.div>

      {/* Divider */}
      <div className="mx-6 h-px bg-peach/15" />

      {/* Navigation */}
      <nav className="flex-1 px-4 py-5 space-y-1">
        <p className="px-4 text-[11px] font-semibold text-peach/50 uppercase tracking-wider mb-3">
          Main Menu
        </p>
        {navItems.map((item, i) => {
          const isActive = pathname === item.href;
          return (
            <motion.div
              key={item.href}
              variants={fadeInUp}
              transition={{ delay: i * 0.05 }}
            >
              <Link
                href={item.href}
                className={`
                  group flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all duration-200 relative overflow-hidden
                  ${
                    isActive
                      ? "text-cream font-semibold"
                      : "text-cream/50 hover:text-cream hover:bg-white/5"
                  }
                `}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute inset-0 bg-orange rounded-lg"
                    transition={bounceTransition}
                    style={{ zIndex: 0 }}
                  />
                )}
                <item.icon
                  size={18}
                  className={`relative z-10 transition-transform duration-200 ${isActive ? "" : "group-hover:scale-110"}`}
                />
                <span className="relative z-10 text-sm">{item.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="activeDot"
                    className="absolute right-3 w-1.5 h-1.5 bg-black rounded-full z-10"
                    transition={bounceTransition}
                  />
                )}
              </Link>
            </motion.div>
          );
        })}
      </nav>

      {/* Bottom Info */}
      <motion.div variants={fadeInUp} className="p-4 mx-4 mb-4">
        <div className="bg-white/5 rounded-xl p-4 border border-white/5">
          <p className="text-xs text-cream/40 mb-1">Storage</p>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold text-cream">75%</span>
            <span className="text-xs text-cream/40">15GB / 20GB</span>
          </div>
          <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "75%" }}
              transition={{ duration: 1, delay: 0.5 }}
              className="h-full bg-orange rounded-full"
            />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
