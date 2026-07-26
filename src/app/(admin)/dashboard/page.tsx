/* eslint-disable react/no-unescaped-entities */
"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import {
  TrendingUp,
  Users,
  DollarSign,
  ShoppingCart,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import toast from "react-hot-toast";

const stats = [
  {
    label: "Revenue",
    value: "$45,231",
    change: "+12.5%",
    icon: DollarSign,
    trend: "up",
  },
  { label: "Users", value: "2,345", change: "+5.2%", icon: Users, trend: "up" },
  {
    label: "Orders",
    value: "1,234",
    change: "-2.1%",
    icon: ShoppingCart,
    trend: "down",
  },
  {
    label: "Growth",
    value: "23.5%",
    change: "+8.4%",
    icon: TrendingUp,
    trend: "up",
  },
];

export default function DashboardPage() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  const handleRefresh = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("Updated!");
    }, 600);
  };

  return (
    <motion.div
      variants={staggerContainer}
      initial="initial"
      animate="animate"
      className="space-y-5 max-w-5xl mx-auto"
    >
      {/* Mobile Header */}
      <motion.div
        variants={fadeInUp}
        className="flex items-center justify-between md:hidden"
      >
        <p className="text-sm text-black/40">Overview</p>
        <button
          onClick={handleRefresh}
          className="text-xs font-medium px-3 py-1.5 bg-black text-cream rounded-lg"
        >
          Refresh
        </button>
      </motion.div>

      {/* Desktop Header */}
      <motion.div
        variants={fadeInUp}
        className="hidden md:flex items-end justify-between"
      >
        <div>
          <h2 className="text-2xl font-bold text-black">Dashboard</h2>
          <p className="text-sm text-black/40 mt-0.5">
            Welcome back, here's what's happening.
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={handleRefresh}
          className="px-5 py-2.5 bg-black text-cream text-sm font-medium rounded-xl"
        >
          Refresh Data
        </motion.button>
      </motion.div>

      {/* Stats Grid: 2 cols mobile, 4 cols desktop */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
        {loading
          ? Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="bg-white border border-peach/20 rounded-2xl p-4 md:p-6"
              >
                <Skeleton circle height={40} width={40} />
                <Skeleton height={28} className="mt-3" />
                <Skeleton height={14} width="60%" className="mt-2" />
              </div>
            ))
          : stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                variants={fadeInUp}
                transition={{ delay: i * 0.06 }}
                whileTap={{ scale: 0.97 }}
                className="bg-white border border-peach/20 rounded-2xl p-4 md:p-6 active:scale-[0.97] transition-transform"
              >
                <div className="flex items-center justify-between mb-3 md:mb-4">
                  <div className="p-2 md:p-2.5 bg-orange/8 rounded-xl">
                    <stat.icon
                      size={18}
                      className="text-orange md:w-5 md:h-5"
                    />
                  </div>
                  <div
                    className={`flex items-center gap-0.5 text-[10px] md:text-xs font-bold px-1.5 py-0.5 md:px-2 md:py-1 rounded-full ${
                      stat.trend === "up"
                        ? "bg-green-50 text-green-600"
                        : "bg-red-50 text-red-500"
                    }`}
                  >
                    {stat.trend === "up" ? (
                      <ArrowUpRight size={10} />
                    ) : (
                      <ArrowDownRight size={10} />
                    )}
                    {stat.change}
                  </div>
                </div>
                <p className="text-xl md:text-2xl font-bold text-black tracking-tight">
                  {stat.value}
                </p>
                <p className="text-xs md:text-sm text-black/40 mt-0.5">
                  {stat.label}
                </p>
              </motion.div>
            ))}
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-5">
        <motion.div
          variants={fadeInUp}
          className="lg:col-span-2 bg-white border border-peach/20 rounded-2xl p-4 md:p-6"
        >
          <div className="flex items-center justify-between mb-4 md:mb-6">
            <h3 className="text-sm md:text-base font-bold text-black">
              Revenue Overview
            </h3>
            <select className="text-[11px] md:text-xs bg-cream border border-peach/30 rounded-lg px-2 py-1 md:px-3 md:py-1.5 text-black/50 focus:outline-none">
              <option>This Week</option>
              <option>This Month</option>
            </select>
          </div>
          {loading ? (
            <Skeleton height={200} className="md:h-[280px]" />
          ) : (
            <div className="flex items-center justify-center h-[200px] md:h-[280px] text-black/20 text-sm">
              Chart — Step 5
            </div>
          )}
        </motion.div>

        <motion.div
          variants={fadeInUp}
          className="bg-white border border-peach/20 rounded-2xl p-4 md:p-6"
        >
          <h3 className="text-sm md:text-base font-bold text-black mb-4 md:mb-6">
            Recent Activity
          </h3>
          {loading ? (
            <div className="space-y-3 md:space-y-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="flex items-center gap-3">
                  <Skeleton circle height={32} width={32} />
                  <div className="flex-1">
                    <Skeleton height={14} />
                    <Skeleton height={12} width="60%" className="mt-1.5" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {[
                {
                  action: "New order received",
                  time: "2 min ago",
                  color: "bg-green-100 text-green-600",
                },
                {
                  action: "User registered",
                  time: "15 min ago",
                  color: "bg-blue-100 text-blue-600",
                },
                {
                  action: "Payment processed",
                  time: "1 hour ago",
                  color: "bg-orange/15 text-orange",
                },
                {
                  action: "Product updated",
                  time: "3 hours ago",
                  color: "bg-purple-100 text-purple-600",
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.08 }}
                  className="flex items-center gap-3"
                >
                  <div
                    className={`w-8 h-8 md:w-9 md:h-9 rounded-lg flex items-center justify-center text-[10px] md:text-xs font-bold ${item.color}`}
                  >
                    {item.action[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-black truncate">
                      {item.action}
                    </p>
                    <p className="text-[11px] text-black/30">{item.time}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
}
