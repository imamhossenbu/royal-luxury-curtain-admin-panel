/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Skeleton from "react-loading-skeleton";
import toast from "react-hot-toast";
import { adminApi, Admin } from "@/lib/api/admin";
import { useAuth } from "@/context/AuthProvider";
import { AdminSearch } from "./AdminSearch";
import { AdminCard } from "./AdminCard";
import { AdminTable } from "./AdminTable";
import { AdminForm } from "./AdminForm";
import { Modal } from "@/components/ui/Modal";
import { staggerContainer, fadeInUp } from "@/lib/animations";

export function AdminListClient() {
  const { admin: currentAdmin } = useAuth();
  const [admins, setAdmins] = useState<Admin[]>([]);
  const [filtered, setFiltered] = useState<Admin[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [selected, setSelected] = useState<Admin | null>(null);
  const [submitLoading, setSubmitLoading] = useState(false);
 

  const fetchAdmins = useCallback(async () => {
    setLoading(true);
    try {
      const res = await adminApi.getAll();
      const data = res.data?.data || res.data || [];
      setAdmins(data);
      setFiltered(data);
    } catch {
      toast.error("Failed to load members");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAdmins();
  }, [fetchAdmins]);

  useEffect(() => {
    const term = search.toLowerCase();
    setFiltered(
      admins.filter(
        (a) =>
          a.name.toLowerCase().includes(term) ||
          a.email.toLowerCase().includes(term),
      ),
    );
  }, [search, admins]);

  const handleAdd = () => {
    setSelected(null);
    setModalOpen(true);
  };
  const handleEdit = (admin: Admin) => {
    setSelected(admin);
    setModalOpen(true);
  };

  const handleSubmit = async (payload: any) => {
    setSubmitLoading(true);
    try {
      if (selected) {
        await adminApi.update(selected._id, payload);
        toast.success("Member updated");
      } else {
        await adminApi.create(payload);
        toast.success("Member created");
      }
      setModalOpen(false);
      fetchAdmins();
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Operation failed");
    } finally {
      setSubmitLoading(false);
    }
  };

  const handleToggleStatus = async (id: string, current: boolean) => {
    try {
      await adminApi.update(id, { isActive: !current });
      setAdmins((prev) =>
        prev.map((a) => (a._id === id ? { ...a, isActive: !current } : a)),
      );
      toast.success(current ? "Member deactivated" : "Member activated");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to update status");
    }
  };

  return (
    <motion.div
      variants={staggerContainer}
      initial="initial"
      animate="animate"
      className="space-y-5 pb-24 md:pb-8"
    >
      <motion.div variants={fadeInUp}>
        <AdminSearch
          value={search}
          onChange={setSearch}
          onAdd={handleAdd}
          resultCount={filtered.length}
        />
      </motion.div>

      {loading ? (
        <div className="space-y-3 md:space-y-0">
          <div className="md:hidden space-y-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="bg-white border border-peach/20 rounded-2xl p-4 space-y-3"
              >
                <div className="flex items-center gap-3">
                  <Skeleton circle height={48} width={48} />
                  <div className="flex-1 space-y-2">
                    <Skeleton height={16} width="60%" />
                    <Skeleton height={12} width="40%" />
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="hidden md:block">
            <Skeleton height={400} borderRadius={16} />
          </div>
        </div>
      ) : (
        <>
          <div className="md:hidden space-y-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((a) => (
                <AdminCard
                  key={a._id}
                  admin={a}
                  currentAdminEmail={currentAdmin?.email}
                  onEdit={handleEdit}
                  onToggleStatus={handleToggleStatus}
                />
              ))}
            </AnimatePresence>
            {filtered.length === 0 && (
              <div className="text-center py-12 text-black/30 text-sm">
                No members found
              </div>
            )}
          </div>

          <div className="hidden md:block">
            <AdminTable
              admins={filtered}
              currentAdminEmail={currentAdmin?.email}
              onEdit={handleEdit}
              onToggleStatus={handleToggleStatus}
            />
            {filtered.length === 0 && (
              <div className="text-center py-12 text-black/30 text-sm bg-white rounded-2xl border border-peach/20 mt-4">
                No members found
              </div>
            )}
          </div>
        </>
      )}

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={selected ? "Edit Member" : "Add Member"}
        maxWidth="max-w-md"
      >
        <AdminForm
          initialData={selected}
          onSubmit={handleSubmit}
          loading={submitLoading}
        />
      </Modal>
    </motion.div>
  );
}
