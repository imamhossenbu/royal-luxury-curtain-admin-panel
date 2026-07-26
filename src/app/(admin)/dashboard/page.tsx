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
    label: "Total Revenue",
    value: "$45,231",
    change: "+12.5%",
    icon: DollarSign,
    trend: "up",
  },
  {
    label: "Active Users",
    value: "2,345",
    change: "+5.2%",
    icon: Users,
    trend: "up",
  },
  {
    label: "Total Orders",
    value: "1,234",
    change: "-2.1%",
    icon: ShoppingCart,
    trend: "down",
  },
  {
    label: "Growth Rate",
    value: "23.5%",
    change: "+8.4%",
    icon: TrendingUp,
    trend: "up",
  },
];

export default function DashboardPage() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleRefresh = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("Dashboard data updated!");
    }, 800);
  };

  return (
    <motion.div
      variants={staggerContainer}
      initial="initial"
      animate="animate"
      className="space-y-8 max-w-7xl"
    >
      {/* Header */}
      <motion.div
        variants={fadeInUp}
        className="flex items-end justify-between"
      >
        <div>
          <h2 className="text-2xl font-bold text-black">Dashboard</h2>
          <p className="text-sm text-black/40 mt-1">
            Welcome back, here's what's happening today.
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={handleRefresh}
          className="px-5 py-2.5 bg-black text-cream text-sm font-medium rounded-xl hover:bg-black/80 transition-colors"
        >
          Refresh Data
        </motion.button>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {loading
          ? Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="bg-white border border-peach/20 rounded-2xl p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <Skeleton circle height={44} width={44} />
                  <Skeleton height={20} width={50} />
                </div>
                <Skeleton height={32} width={120} />
                <Skeleton height={16} width={80} className="mt-2" />
              </div>
            ))
          : stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                variants={fadeInUp}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -3 }}
                className="bg-white border border-peach/20 rounded-2xl p-6 hover:shadow-lg hover:shadow-orange/5 transition-all duration-300 cursor-pointer group"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="p-2.5 bg-orange/8 rounded-xl group-hover:bg-orange/15 transition-colors">
                    <stat.icon size={20} className="text-orange" />
                  </div>
                  <div
                    className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${
                      stat.trend === "up"
                        ? "bg-green-50 text-green-600"
                        : "bg-red-50 text-red-500"
                    }`}
                  >
                    {stat.trend === "up" ? (
                      <ArrowUpRight size={12} />
                    ) : (
                      <ArrowDownRight size={12} />
                    )}
                    {stat.change}
                  </div>
                </div>
                <p className="text-2xl font-bold text-black tracking-tight">
                  {stat.value}
                </p>
                <p className="text-sm text-black/40 mt-1">{stat.label}</p>
              </motion.div>
            ))}
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <motion.div
          variants={fadeInUp}
          className="lg:col-span-2 bg-white border border-peach/20 rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-base font-bold text-black">Revenue Overview</h3>
            <select className="text-xs bg-cream border border-peach/30 rounded-lg px-3 py-1.5 text-black/60 focus:outline-none focus:border-orange">
              <option>This Week</option>
              <option>This Month</option>
              <option>This Year</option>
            </select>
          </div>
          {loading ? (
            <Skeleton height={280} />
          ) : (
            <div className="flex items-center justify-center h-[280px] text-black/25 text-sm">
              Chart component — coming in Step 4
            </div>
          )}
        </motion.div>

        <motion.div
          variants={fadeInUp}
          className="bg-white border border-peach/20 rounded-2xl p-6"
        >
          <h3 className="text-base font-bold text-black mb-6">
            Recent Activity
          </h3>
          {loading ? (
            <div className="space-y-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="flex items-center gap-3">
                  <Skeleton circle height={36} width={36} />
                  <div className="flex-1">
                    <Skeleton height={14} width="80%" />
                    <Skeleton height={12} width="50%" className="mt-2" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-5">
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
                {
                  action: "Review submitted",
                  time: "5 hours ago",
                  color: "bg-pink-100 text-pink-600",
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center text-xs font-bold ${item.color}`}
                  >
                    {item.action[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-black truncate">
                      {item.action}
                    </p>
                    <p className="text-xs text-black/35">{item.time}</p>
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
