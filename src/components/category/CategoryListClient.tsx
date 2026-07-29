/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import Skeleton from "react-loading-skeleton";
import toast from "react-hot-toast";
import { categoryApi, Category, CategoryTreeNode } from "@/lib/api/category";
import { CategorySearch } from "./CategorySearch";
import { CategoryForm } from "./CategoryForm";
import { CategoryTree } from "./CategoryTree";
import { Modal } from "@/components/ui/Modal";
import { staggerContainer, fadeInUp } from "@/lib/animations";

export function CategoryListClient() {
  const [tree, setTree] = useState<CategoryTreeNode[]>([]);
  const [filteredTree, setFilteredTree] = useState<CategoryTreeNode[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [selected, setSelected] = useState<Category | null>(null);
  const [submitLoading, setSubmitLoading] = useState(false);

  const fetchTree = useCallback(async () => {
    setLoading(true);
    try {
      const res = await categoryApi.getAdminTree();
      const data: CategoryTreeNode[] = res.data?.data || res.data || [];
      setTree(data);
      setFilteredTree(data);
    } catch {
      toast.error("Failed to load categories");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTree();
  }, [fetchTree]);

  useEffect(() => {
    const term = search.toLowerCase().trim();
    if (!term) {
      setFilteredTree(tree);
      return;
    }
    const result = tree
      .map((parent) => {
        const parentMatches = parent.name.toLowerCase().includes(term);
        const matchingChildren = parent.subCategories.filter((c) =>
          c.name.toLowerCase().includes(term),
        );
        if (parentMatches) return parent;
        if (matchingChildren.length > 0) {
          return { ...parent, subCategories: matchingChildren };
        }
        return null;
      })
      .filter((c): c is CategoryTreeNode => c !== null);
    setFilteredTree(result);
  }, [search, tree]);

  const totalCount = tree.reduce(
    (sum, p) => sum + 1 + p.subCategories.length,
    0,
  );

  const handleAdd = () => {
    setSelected(null);
    setModalOpen(true);
  };
  const handleEdit = (cat: Category) => {
    setSelected(cat);
    setModalOpen(true);
  };

  const handleSubmit = async (formData: FormData) => {
    setSubmitLoading(true);
    try {
      if (selected) {
        await categoryApi.update(selected._id, formData);
        toast.success("Category updated");
      } else {
        await categoryApi.create(formData);
        toast.success("Category created");
      }
      setModalOpen(false);
      fetchTree();
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Operation failed");
    } finally {
      setSubmitLoading(false);
    }
  };

  const handleToggleStatus = async (id: string, current: boolean) => {
    setTree((prev) =>
      prev.map((p) => ({
        ...p,
        isActive: p._id === id ? !current : p.isActive,
        subCategories: p.subCategories.map((c) =>
          c._id === id ? { ...c, isActive: !current } : c,
        ),
      })),
    );
    try {
      const formData = new FormData();
      formData.append("isActive", (!current).toString());
      await categoryApi.update(id, formData);
      toast.success(current ? "Category hidden" : "Category activated");
    } catch (err: any) {
      fetchTree();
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
        <CategorySearch
          value={search}
          onChange={setSearch}
          onAdd={handleAdd}
          resultCount={totalCount}
        />
      </motion.div>

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} height={64} borderRadius={16} />
          ))}
        </div>
      ) : (
        <CategoryTree
          tree={filteredTree}
          onEdit={handleEdit}
          onToggleStatus={handleToggleStatus}
        />
      )}

      {filteredTree.length === 0 && !loading && (
        <div className="text-center py-12 text-black/30 text-sm bg-white rounded-2xl border border-peach/20">
          No categories found
        </div>
      )}

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={selected ? "Edit Category" : "Add Category"}
        maxWidth="max-w-md"
      >
        {/* KEY PROP: Forces complete remount when editing different category */}
        <CategoryForm
          key={selected?._id || "new"}
          initialData={selected}
          onSubmit={handleSubmit}
          loading={submitLoading}
        />
      </Modal>
    </motion.div>
  );
}
