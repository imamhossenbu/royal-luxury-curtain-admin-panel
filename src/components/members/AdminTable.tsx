"use client";

import { motion } from "framer-motion";
import { Pencil, Shield, User, Eye, EyeOff } from "lucide-react";
import { Admin } from "@/lib/api/admin";
import Image from "next/image";
import { getImageUrl } from "@/lib/utils";

interface Props {
  admins: Admin[];
  currentAdminEmail?: string;
  onEdit: (admin: Admin) => void;
  onToggleStatus: (id: string, current: boolean) => void;
}

export function AdminTable({
  admins,
  currentAdminEmail,
  onEdit,
  onToggleStatus,
}: Props) {
  return (
    <div className="bg-white border border-peach/20 rounded-2xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-peach/15">
              <th className="text-left text-xs font-bold text-black/40 uppercase tracking-wider px-5 py-3.5">
                Admin
              </th>
              <th className="text-left text-xs font-bold text-black/40 uppercase tracking-wider px-5 py-3.5">
                Role
              </th>
              <th className="text-left text-xs font-bold text-black/40 uppercase tracking-wider px-5 py-3.5">
                Status
              </th>
              <th className="text-right text-xs font-bold text-black/40 uppercase tracking-wider px-5 py-3.5">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {admins.map((admin, i) => {
              const isSelf = admin.email === currentAdminEmail;
              return (
                <motion.tr
                  key={admin._id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.03 }}
                  className="border-b border-peach/10 last:border-0 hover:bg-cream/50 transition-colors"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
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
                      <div>
                        <p className="text-sm font-semibold text-black">
                          {admin.name}
                        </p>
                        <p className="text-xs text-black/40">{admin.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full ${
                        admin.role === "super_admin"
                          ? "bg-orange/10 text-orange"
                          : "bg-black/5 text-black/50"
                      }`}
                    >
                      {admin.role === "super_admin" ? "Super Admin" : "Admin"}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <button
                      onClick={() =>
                        !isSelf && onToggleStatus(admin._id, admin.isActive)
                      }
                      disabled={isSelf}
                      className={`text-xs font-bold px-2.5 py-1 rounded-full transition-colors ${
                        isSelf
                          ? "bg-black/5 text-black/30 cursor-not-allowed"
                          : admin.isActive
                            ? "bg-green-50 text-green-600 hover:bg-green-100"
                            : "bg-black/5 text-black/40 hover:bg-black/10"
                      }`}
                    >
                      {admin.isActive ? "Active" : "Inactive"}
                    </button>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => onEdit(admin)}
                        disabled={isSelf}
                        className={`p-2 rounded-lg transition-colors ${
                          isSelf
                            ? "text-black/20 cursor-not-allowed"
                            : "text-black/40 hover:bg-peach/15 hover:text-orange"
                        }`}
                      >
                        <Pencil size={15} />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
