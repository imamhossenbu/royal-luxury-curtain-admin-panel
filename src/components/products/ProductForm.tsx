"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FormInput } from "@/components/ui/FormInput";
import { SubmitButton } from "@/components/ui/SubmitButton";

import { SizeInput } from "@/components/ui/SizeInput";
import { categoryApi, Category } from "@/lib/api/category";
import { Product } from "@/lib/api/products";
import { parseSizes } from "@/lib/utils";
import toast from "react-hot-toast";
import Skeleton from "react-loading-skeleton";
import { MediaUpload } from "./MediaUpload";

interface Props {
  initialData?: Product | null;
  onSubmit: (formData: FormData) => Promise<void>;
  loading: boolean;
}

export function ProductForm({ initialData, onSubmit, loading }: Props) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [catLoading, setCatLoading] = useState(true);
  const [newImages, setNewImages] = useState<File[]>([]);
  const [existingImages, setExistingImages] = useState<string[]>(
    () => initialData?.images || [],
  );
  const [video, setVideo] = useState<File | null>(null);
  const [existingVideo, setExistingVideo] = useState<string | undefined>(
    () => initialData?.video,
  );
  const [sizes, setSizes] = useState<string[]>(() =>
    parseSizes(initialData?.sizes),
  );

  useEffect(() => {
    categoryApi
      .getAll()
      .then((res) => setCategories(res.data?.data || res.data || []))
      .catch(() => toast.error("Failed to load categories"))
      .finally(() => setCatLoading(false));
  }, []);

  const handleRemoveExisting = (index: number) => {
    setExistingImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleRemoveExistingVideo = () => {
    setExistingVideo(undefined);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    const totalImages = existingImages.length + newImages.length;
    if (totalImages === 0) {
      toast.error("At least one product image is required.");
      return;
    }

    const formData = new FormData();

    formData.append("name", form.productName.value);
    formData.append("description", form.description.value);
    formData.append("salePrice", form.salePrice.value);

    if (form.oldPrice?.value) {
      formData.append("oldPrice", form.oldPrice.value);
    }

    formData.append("sizes", JSON.stringify(sizes));
    formData.append("category", form.category.value);

    if (form.subCategory?.value) {
      formData.append("subCategory", form.subCategory.value);
    }

    if (form.whatsappNumber?.value) {
      formData.append("whatsappNumber", form.whatsappNumber.value);
    }

    formData.append("isFeatured", form.isFeatured.checked ? "true" : "false");
    formData.append("isActive", form.isActive.checked ? "true" : "false");

    // Append new images
    newImages.forEach((file) => formData.append("images", file));

    // Append new video
    if (video) {
      formData.append("video", video);
    }

    // Send kept existing images
    if (initialData) {
      formData.append("existingImages", JSON.stringify(existingImages));
    }

    // Signal video removal if needed
    if (initialData && !existingVideo && !video) {
      formData.append("video", "");
    }

    await onSubmit(formData);
  };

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
          label="Sale Price (AED)"
          name="salePrice"
          type="number"
          required
          defaultValue={initialData?.salePrice}
          placeholder="0.00"
        />
        <FormInput
          label="Old Price (AED)"
          name="oldPrice"
          type="number"
          defaultValue={initialData?.oldPrice}
          placeholder="Optional"
        />
      </div>

      <SizeInput value={sizes} onChange={setSizes} label="Sizes" />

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

      <MediaUpload
        newImages={newImages}
        onChangeNewImages={setNewImages}
        existingImages={existingImages}
        onRemoveExisting={handleRemoveExisting}
        video={video}
        onChangeVideo={setVideo}
        existingVideo={existingVideo}
        onRemoveExistingVideo={handleRemoveExistingVideo}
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
