"use client";

import { LayoutDashboard, Layers, Package, Users } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
  { icon: Layers, label: "Category", href: "/category" },
  { icon: Package, label: "Products", href: "/products" },
  { icon: Users, label: "Members", href: "/members" },
];

export function Navigation() {
  const pathname = usePathname();

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-[220px] bg-black text-cream flex-col shrink-0 h-screen">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="flex flex-col h-full"
        >
          <motion.div variants={fadeInUp} className="p-6 pb-2">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-orange rounded-xl flex items-center justify-center">
                <span className="text-black font-bold text-sm">A</span>
              </div>
              <span className="text-lg font-bold tracking-tight">Admin</span>
            </div>
          </motion.div>

          <nav className="flex-1 px-3 py-6 space-y-1">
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
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      isActive
                        ? "bg-orange text-black"
                        : "text-cream/45 hover:text-cream hover:bg-white/5"
                    }`}
                  >
                    <item.icon size={18} strokeWidth={isActive ? 2.5 : 2} />
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.div
                        layoutId="activeSidebar"
                        className="ml-auto w-1.5 h-1.5 bg-black rounded-full"
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 30,
                        }}
                      />
                    )}
                  </Link>
                </motion.div>
              );
            })}
          </nav>

          <motion.div variants={fadeInUp} className="p-4">
            <div className="bg-white/5 rounded-xl p-4 border border-white/5">
              <p className="text-[11px] text-cream/40 mb-2">Storage</p>
              <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "75%" }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className="h-full bg-orange rounded-full"
                />
              </div>
              <p className="text-[10px] text-cream/30 mt-1.5">
                15GB / 20GB used
              </p>
            </div>
          </motion.div>
        </motion.div>
      </aside>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-lg border-t border-peach/25 z-50 pb-[env(safe-area-inset-bottom)]">
        <div className="flex items-center justify-around px-1 py-1.5">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative flex flex-col items-center gap-0.5 px-3 py-2 rounded-2xl min-w-[68px] transition-all ${
                  isActive ? "text-orange" : "text-black/30"
                }`}
              >
                <item.icon size={22} strokeWidth={isActive ? 2.5 : 1.5} />
                <span className="text-[10px] font-semibold">{item.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="mobileTabDot"
                    className="absolute -top-0.5 w-1 h-1 bg-orange rounded-full"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
