/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Skeleton from "react-loading-skeleton";
import toast from "react-hot-toast";
import { productApi, Product } from "@/lib/api/products";
import { ProductSearch } from "./ProductSearch";
import { ProductCard } from "./ProductCard";
import { ProductTable } from "./ProductTable";
import { ProductForm } from "./ProductForm";
import { ProductDetail } from "./ProductDetail";
import { DeleteConfirm } from "./DeleteConfirm";
import { Modal } from "@/components/ui/Modal";
import { staggerContainer, fadeInUp } from "@/lib/animations";

export function ProductListClient() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filtered, setFiltered] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const res = await productApi.getAll();
      const data = res.data?.data || res.data || [];
      setProducts(data);
      setFiltered(data);
    } catch {
      toast.error("Failed to load products");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  useEffect(() => {
    const term = search.toLowerCase();
    setFiltered(products.filter((p) => p.name.toLowerCase().includes(term)));
  }, [search, products]);

  const handleViewDetail = (product: Product) => {
    setSelectedProduct(product);
    setDetailOpen(true);
  };

  const handleAdd = () => {
    setSelectedProduct(null);
    setModalOpen(true);
  };
  const handleEdit = (product: Product) => {
    setSelectedProduct(product);
    setModalOpen(true);
  };

  const handleSubmit = async (formData: FormData) => {
    setSubmitLoading(true);
    try {
      if (selectedProduct) {
        await productApi.update(selectedProduct._id, formData);
        toast.success("Product updated");
      } else {
        await productApi.create(formData);
        toast.success("Product created");
      }
      setModalOpen(false);
      fetchProducts();
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Operation failed");
    } finally {
      setSubmitLoading(false);
    }
  };

  const handleDeleteClick = (id: string) => {
    const product = products.find((p) => p._id === id);
    if (product) {
      setSelectedProduct(product);
      setDeleteModalOpen(true);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!selectedProduct) return;
    setDeleteLoading(true);
    try {
      await productApi.delete(selectedProduct._id);
      toast.success("Product deleted");
      setDeleteModalOpen(false);
      fetchProducts();
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Delete failed");
    } finally {
      setDeleteLoading(false);
    }
  };

  const handleToggleStatus = async (id: string, current: boolean) => {
    setProducts((prev) =>
      prev.map((p) => (p._id === id ? { ...p, isActive: !current } : p)),
    );
    toast.success(current ? "Product hidden" : "Product activated");
  };

  return (
    <motion.div
      variants={staggerContainer}
      initial="initial"
      animate="animate"
      className="space-y-5 pb-24 md:pb-8"
    >
      <motion.div variants={fadeInUp}>
        <ProductSearch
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
                className="bg-white border border-peach/20 rounded-2xl p-4"
              >
                <div className="flex gap-3">
                  <Skeleton height={80} width={80} borderRadius={12} />
                  <div className="flex-1 space-y-2">
                    <Skeleton height={16} width="70%" />
                    <Skeleton height={24} width={80} />
                    <Skeleton height={14} width={50} />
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
              {filtered.map((product) => (
                <ProductCard
                  key={product._id}
                  product={product}
                  onEdit={handleEdit}
                  onDelete={handleDeleteClick}
                  onToggleStatus={handleToggleStatus}
                  onViewDetail={handleViewDetail}
                />
              ))}
            </AnimatePresence>
            {filtered.length === 0 && (
              <div className="text-center py-12 text-black/30 text-sm">
                No products found
              </div>
            )}
          </div>

          <div className="hidden md:block">
            <ProductTable
              products={filtered}
              onEdit={handleEdit}
              onDelete={handleDeleteClick}
              onToggleStatus={handleToggleStatus}
            />
            {filtered.length === 0 && (
              <div className="text-center py-12 text-black/30 text-sm bg-white rounded-2xl border border-peach/20 mt-4">
                No products found
              </div>
            )}
          </div>
        </>
      )}

      {/* Add/Edit Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={selectedProduct ? "Edit Product" : "Add Product"}
        maxWidth="max-w-md"
      >
        <ProductForm
          initialData={selectedProduct}
          onSubmit={handleSubmit}
          loading={submitLoading}
        />
      </Modal>

      {/* Detail Modal */}
      <ProductDetail
        product={selectedProduct}
        isOpen={detailOpen}
        onClose={() => setDetailOpen(false)}
      />

      {/* Delete Modal */}
      <Modal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        title="Confirm Delete"
        maxWidth="max-w-sm"
      >
        <DeleteConfirm
          productName={selectedProduct?.name || ""}
          onConfirm={handleDeleteConfirm}
          onCancel={() => setDeleteModalOpen(false)}
          loading={deleteLoading}
        />
      </Modal>
    </motion.div>
  );
}
