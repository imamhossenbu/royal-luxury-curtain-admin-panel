"use client";

import { motion } from "framer-motion";
import { Pencil, Shield, User, Eye, EyeOff } from "lucide-react";
import { Admin } from "@/lib/api/admin";
import { useAuth } from "@/context/AuthProvider";
import Image from "next/image";
import { getImageUrl } from "@/lib/utils";

interface Props {
  admin: Admin;
  currentAdminEmail?: string;
  onEdit: (admin: Admin) => void;
  onToggleStatus: (id: string, current: boolean) => void;
}

export function AdminCard({
  admin,
  currentAdminEmail,
  onEdit,
  onToggleStatus,
}: Props) {
  const isSelf = admin.email === currentAdminEmail;

  console.log(admin.image);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="bg-white border border-peach/20 rounded-2xl p-4 space-y-3"
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div
            className={`w-12 h-12 rounded-xl flex items-center justify-center text-sm font-bold ${
              admin.role === "super_admin"
                ? "bg-orange/15 text-orange"
                : "bg-cream border border-peach/20 text-black/50"
            }`}
          >
            {admin?.image ? (
              <div
                className="relative rounded-xl overflow-hidden shrink-0 border border-peach/30"
                style={{ width: 40, height: 40 }}
              >
                <Image
                  src={getImageUrl(admin.image)}
                  alt={admin.name || "Admin"}
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
            ) : (
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center text-sm font-bold ${
                  admin.role === "super_admin"
                    ? "bg-orange/15 text-orange"
                    : "bg-cream border border-peach/20 text-black/50"
                }`}
              >
                {admin.role === "super_admin" ? (
                  <Shield size={20} />
                ) : (
                  <User size={20} />
                )}
              </div>
            )}
          </div>
          <div className="min-w-0">
            <h3 className="text-sm font-bold text-black truncate">
              {admin.name}
            </h3>
            <p className="text-xs text-black/40 truncate">{admin.email}</p>
          </div>
        </div>
        <span
          className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
            admin.isActive
              ? "bg-green-50 text-green-600"
              : "bg-black/5 text-black/40"
          }`}
        >
          {admin.isActive ? "Active" : "Inactive"}
        </span>
      </div>

      <div className="flex items-center gap-2 pt-2 border-t border-peach/10">
        <div className="flex-1">
          <span
            className={`inline-flex items-center gap-1 text-[11px] font-bold px-2 py-1 rounded-full ${
              admin.role === "super_admin"
                ? "bg-orange/10 text-orange"
                : "bg-black/5 text-black/50"
            }`}
          >
            {admin.role === "super_admin" ? "Super Admin" : "Admin"}
          </span>
        </div>

        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => onToggleStatus(admin._id, admin.isActive)}
          disabled={isSelf}
          className={`p-2 rounded-xl transition-colors ${
            isSelf
              ? "bg-black/5 text-black/20 cursor-not-allowed"
              : "bg-cream text-black/40 hover:bg-peach/20 hover:text-orange"
          }`}
          title={isSelf ? "Cannot deactivate yourself" : ""}
        >
          {admin.isActive ? <EyeOff size={14} /> : <Eye size={14} />}
        </motion.button>

        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => onEdit(admin)}
          disabled={isSelf}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
            isSelf
              ? "bg-black/5 text-black/20 cursor-not-allowed"
              : "bg-cream text-black/70 hover:bg-peach/20"
          }`}
        >
          <Pencil size={13} />
          Edit
        </motion.button>
      </div>
    </motion.div>
  );
}
