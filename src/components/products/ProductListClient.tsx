/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Skeleton from "react-loading-skeleton";
import toast from "react-hot-toast";
import { productApi, Product } from "@/lib/api/products";
import { categoryApi, Category, CategoryTreeNode } from "@/lib/api/category";
import { ProductSearch } from "./ProductSearch";
import { ProductCard } from "./ProductCard";
import { ProductTable } from "./ProductTable";
import { ProductForm } from "./ProductForm";
import { ProductDetail } from "./ProductDetail";
import { DeleteConfirm } from "./DeleteConfirm";
import { Modal } from "@/components/ui/Modal";
import { staggerContainer, fadeInUp } from "@/lib/animations";

/**
 * Flat category list থেকে tree structure বানায়।
 * তোমার Category type অনুযায়ী parent field এর নাম ঠিক করে নিও।
 * সাধারণত: parentId / parent / parentCategory — যেটা আছে তাই ব্যবহার করো।
 */
function buildCategoryTree(categories: Category[]): CategoryTreeNode[] {
  const map = new Map<string, CategoryTreeNode>();
  const roots: CategoryTreeNode[] = [];

  // প্রথমে সব node initialize
  categories.forEach((cat) => {
    const id = (cat as any)._id?.toString?.() || (cat as any)._id;
    map.set(id, {
      _id: id,
      name: (cat as any).name,
      subCategories: [],
      slug: "",
      isActive: false,
      createdAt: "",
      updatedAt: ""
    });
  });

  // এরপর hierarchy বানাই
  categories.forEach((cat) => {
    const id = (cat as any)._id?.toString?.() || (cat as any)._id;
    const parentId =
      (cat as any).parentId?.toString?.() ||
      (cat as any).parent?.toString?.() ||
      (cat as any).parentCategory?.toString?.();

    const node = map.get(id)!;

    if (parentId && map.has(parentId)) {
      map.get(parentId)!.subCategories.push({
        _id: node._id,
        name: node.name,
        slug: "",
        isActive: false,
        createdAt: "",
        updatedAt: ""
      });
    } else {
      roots.push(node);
    }
  });

  return roots;
}

/**
 * নির্বাচিত category ID এর জন্য সব ম্যাচিং ID রিটার্ন করে।
 * Parent হলে: parent ID + তার সব subcategory ID
 * Subcategory হলে: শুধু ওই subcategory ID
 */
function getMatchingCategoryIds(
  tree: CategoryTreeNode[],
  selectedId: string
): string[] {
  for (const parent of tree) {
    if (parent._id === selectedId) {
      return [parent._id, ...parent.subCategories.map((s) => s._id)];
    }
    const sub = parent.subCategories.find((s) => s._id === selectedId);
    if (sub) {
      return [sub._id];
    }
  }
  return [selectedId];
}

export function ProductListClient() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filtered, setFiltered] = useState<Product[]>([]);
  const [categoryTree, setCategoryTree] = useState<CategoryTreeNode[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [prodRes, catRes] = await Promise.all([
        productApi.getAll(),
        categoryApi.getAll(),
      ]);
      const prodData = prodRes.data?.data || prodRes.data || [];
      const catData = catRes.data?.data || catRes.data || [];
      setProducts(prodData);
      setFiltered(prodData);

      // যদি API সরাসরি tree return করে:
      // setCategoryTree(catData);
      // নাহলে flat list থেকে tree বানাও:
      const tree = buildCategoryTree(catData);
      setCategoryTree(tree);
    } catch {
      toast.error("Failed to load products");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  useEffect(() => {
    const term = search.toLowerCase().trim();
    let result = products;

    // Search filter
    if (term) {
      result = result.filter((p) => p.name.toLowerCase().includes(term));
    }

    // Category filter — parent select করলে subcategories সহ দেখাবে
    if (categoryFilter) {
      const allowedIds = getMatchingCategoryIds(categoryTree, categoryFilter);
      result = result.filter((p) => {
        const prodCatId =
          typeof p.category === "string"
            ? p.category
            : (p.category as any)?._id?.toString();
        return allowedIds.includes(prodCatId);
      });
    }

    setFiltered(result);
  }, [search, categoryFilter, products, categoryTree]);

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
      fetchData();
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
      fetchData();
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
          categoryId={categoryFilter}
          onCategoryChange={setCategoryFilter}
          categoryTree={categoryTree}   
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
                    <Skeleton height={14} width="50%" />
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

      <ProductDetail
        product={selectedProduct}
        isOpen={detailOpen}
        onClose={() => setDetailOpen(false)}
      />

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