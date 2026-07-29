"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FormInput } from "@/components/ui/FormInput";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { ImageUpload } from "@/components/ui/ImageUpload";
import { categoryApi, Category } from "@/lib/api/category";
import { Product } from "@/lib/api/products";
import toast from "react-hot-toast";
import Skeleton from "react-loading-skeleton";

interface Props {
  initialData?: Product | null;
  onSubmit: (formData: FormData) => Promise<void>;
  loading: boolean;
}

export function ProductForm({ initialData, onSubmit, loading }: Props) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [catLoading, setCatLoading] = useState(true);
  const [images, setImages] = useState<FileList | null>(null);
  const [removedImages, setRemovedImages] = useState<number[]>([]);

  useEffect(() => {
    categoryApi
      .getAll()
      .then((res) => setCategories(res.data?.data || res.data || []))
      .catch(() => toast.error("Failed to load categories"))
      .finally(() => setCatLoading(false));
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData();

    formData.append("name", form.productName.value);
    formData.append("description", form.description.value);
    formData.append("salePrice", form.salePrice.value);

    if (form.oldPrice?.value) {
      formData.append("oldPrice", form.oldPrice.value);
    }

    // Sizes: comma separated → JSON array
    const sizesRaw = form.sizes.value as string;
    const sizesArray = sizesRaw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    formData.append("sizes", JSON.stringify(sizesArray));

    formData.append("category", form.category.value);

    if (form.subCategory?.value) {
      formData.append("subCategory", form.subCategory.value);
    }

    if (form.whatsappNumber?.value) {
      formData.append("whatsappNumber", form.whatsappNumber.value);
    }

    formData.append("isFeatured", form.isFeatured.checked ? "true" : "false");
    formData.append("isActive", form.isActive.checked ? "true" : "false");

    if (images) {
      Array.from(images).forEach((file) => formData.append("images", file));
    }

    if (initialData && removedImages.length > 0) {
      formData.append("removedImages", JSON.stringify(removedImages));
    }

    await onSubmit(formData);
  };

  const existingImages =
    initialData?.images?.filter((_, i) => !removedImages.includes(i)) || [];

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <FormInput
        label="Product Name"
        name="productName"
        required
        defaultValue={initialData?.name}
        placeholder="e.g. Premium Curtain"
      />

      <div className="space-y-1.5">
        <label className="text-sm font-semibold text-black/80">
          Description <span className="text-orange">*</span>
        </label>
        <textarea
          name="description"
          rows={3}
          required
          minLength={10}
          defaultValue={initialData?.description}
          placeholder="Minimum 10 characters..."
          className="w-full px-4 py-3 bg-white border border-peach/40 rounded-xl text-sm focus:outline-none focus:border-orange focus:ring-[3px] focus:ring-orange/10 transition-all placeholder:text-black/20 resize-none"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <FormInput
          label="Sale Price ($)"
          name="salePrice"
          type="number"
          required
          defaultValue={initialData?.salePrice}
          placeholder="0.00"
        />
        <FormInput
          label="Old Price ($)"
          name="oldPrice"
          type="number"
          defaultValue={initialData?.oldPrice}
          placeholder="Optional"
        />
      </div>

      <FormInput
        label="Sizes (comma separated)"
        name="sizes"
        defaultValue={initialData?.sizes?.join(", ") || ""}
        placeholder="Small, Medium, Large"
      />

      <div className="space-y-1.5">
        <label className="text-sm font-semibold text-black/80">
          Category <span className="text-orange">*</span>
        </label>
        {catLoading ? (
          <Skeleton height={48} borderRadius={12} />
        ) : (
          <select
            name="category"
            required
            defaultValue={initialData?.category || ""}
            className="w-full px-4 py-3.5 bg-white border border-peach/40 rounded-xl text-sm focus:outline-none focus:border-orange focus:ring-[3px] focus:ring-orange/10 transition-all text-black"
          >
            <option value="" disabled>
              Select category
            </option>
            {categories.map((cat) => (
              <option key={cat._id} value={cat._id}>
                {cat.name}
              </option>
            ))}
          </select>
        )}
      </div>

      <FormInput
        label="WhatsApp Number (optional)"
        name="whatsappNumber"
        defaultValue={initialData?.whatsappNumber}
        placeholder="+8801XXXXXXXXX"
      />

      <ImageUpload
        images={images}
        onChange={setImages}
        existingImages={existingImages}
        onRemoveExisting={(i) => setRemovedImages([...removedImages, i])}
      />

      <div className="space-y-2">
        <label className="flex items-center gap-3 p-3 bg-white border border-peach/20 rounded-xl cursor-pointer">
          <input
            type="checkbox"
            name="isActive"
            defaultChecked={initialData ? initialData.isActive : true}
            className="w-5 h-5 rounded border-peach/40 text-orange focus:ring-orange/20"
          />
          <span className="text-sm font-medium text-black/70">
            Active / Visible
          </span>
        </label>
        <label className="flex items-center gap-3 p-3 bg-white border border-peach/20 rounded-xl cursor-pointer">
          <input
            type="checkbox"
            name="isFeatured"
            defaultChecked={initialData?.isFeatured || false}
            className="w-5 h-5 rounded border-peach/40 text-orange focus:ring-orange/20"
          />
          <span className="text-sm font-medium text-black/70">
            Featured Product
          </span>
        </label>
      </div>

      <motion.div className="pt-2">
        <SubmitButton loading={loading}>
          {initialData ? "Update Product" : "Create Product"}
        </SubmitButton>
      </motion.div>
    </form>
  );
}
