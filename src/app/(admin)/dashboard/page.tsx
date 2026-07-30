/* eslint-disable react/no-unescaped-entities */
"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { Package, LayoutGrid, ArrowRight } from "lucide-react";
import Link from "next/link";
import toast from "react-hot-toast";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { dashboardApi, DashboardStats } from "@/lib/api/dashboard";
import { getImageUrl } from "@/lib/utils";

function timeAgo(dateString: string) {
  const diffMs = Date.now() - new Date(dateString).getTime();
  const minutes = Math.floor(diffMs / 60000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    dashboardApi
      .getStats()
      .then((res) => setStats(res.data?.data || res.data))
      .catch(() => toast.error("Failed to load dashboard"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <motion.div
      variants={staggerContainer}
      initial="initial"
      animate="animate"
      className="space-y-5 max-w-5xl mx-auto pb-8"
    >
      {/* Header */}
      <motion.div variants={fadeInUp}>
        <h2 className="text-xl md:text-2xl font-bold text-black">Dashboard</h2>
        <p className="text-sm text-black/40 mt-0.5">
          Welcome back, here's what's happening.
        </p>
      </motion.div>

      {/* Stats: Total Products / Total Categories */}
      <div className="grid grid-cols-2 gap-3 md:gap-5">
        {loading ? (
          Array.from({ length: 2 }).map((_, i) => (
            <div
              key={i}
              className="bg-white border border-peach/20 rounded-2xl p-4 md:p-6"
            >
              <Skeleton circle height={40} width={40} />
              <Skeleton height={28} className="mt-3" />
              <Skeleton height={14} width="60%" className="mt-2" />
            </div>
          ))
        ) : (
          <>
            <motion.div
              variants={fadeInUp}
              className="bg-white border border-peach/20 rounded-2xl p-4 md:p-6"
            >
              <div className="p-2 md:p-2.5 bg-orange/8 rounded-xl w-fit mb-3 md:mb-4">
                <Package size={18} className="text-orange md:w-5 md:h-5" />
              </div>
              <p className="text-2xl md:text-3xl font-bold text-black tracking-tight">
                {stats?.totalProducts ?? 0}
              </p>
              <p className="text-xs md:text-sm text-black/40 mt-0.5">
                Total Products
              </p>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              transition={{ delay: 0.06 }}
              className="bg-white border border-peach/20 rounded-2xl p-4 md:p-6"
            >
              <div className="p-2 md:p-2.5 bg-orange/8 rounded-xl w-fit mb-3 md:mb-4">
                <LayoutGrid size={18} className="text-orange md:w-5 md:h-5" />
              </div>
              <p className="text-2xl md:text-3xl font-bold text-black tracking-tight">
                {stats?.totalCategories ?? 0}
              </p>
              <p className="text-xs md:text-sm text-black/40 mt-0.5">
                Total Categories
              </p>
            </motion.div>
          </>
        )}
      </div>

      {/* Recent Products */}
      <motion.div
        variants={fadeInUp}
        className="bg-white border border-peach/20 rounded-2xl p-4 md:p-6"
      >
        <div className="flex items-center justify-between mb-4 md:mb-5">
          <h3 className="text-sm md:text-base font-bold text-black">
            Recently Added Products
          </h3>
          <Link
            href="/products"
            className="flex items-center gap-1 text-xs font-semibold text-orange"
          >
            View all
            <ArrowRight size={13} />
          </Link>
        </div>

        {loading ? (
          <div className="space-y-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="flex items-center gap-3">
                <Skeleton width={44} height={44} borderRadius={10} />
                <div className="flex-1">
                  <Skeleton height={14} width="70%" />
                  <Skeleton height={12} width="40%" className="mt-1.5" />
                </div>
              </div>
            ))}
          </div>
        ) : stats?.recentProducts.length ? (
          <div className="space-y-1">
            {stats.recentProducts.map((product, i) => (
              <motion.div
                key={product._id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + i * 0.06 }}
                className="flex items-center gap-3 py-2.5 border-b border-peach/10 last:border-0"
              >
                <div className="relative w-11 h-11 rounded-xl overflow-hidden bg-cream border border-peach/20 shrink-0">
                  {product.images?.[0] ? (
                    <Image
                      src={getImageUrl(product.images[0])}
                      alt={product.name}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[9px] text-black/20">
                      N/A
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-black truncate">
                    {product.name}
                  </p>
                  <p className="text-xs text-black/40">
                    AED {product.salePrice} · {timeAgo(product.createdAt)}
                  </p>
                </div>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                    product.isActive
                      ? "bg-green-50 text-green-600"
                      : "bg-black/5 text-black/40"
                  }`}
                >
                  {product.isActive ? "Active" : "Draft"}
                </span>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-10 text-sm text-black/30">
            No products added yet
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
