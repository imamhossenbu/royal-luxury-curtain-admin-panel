/* eslint-disable react/no-unescaped-entities */
/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FormInput } from "@/components/ui/FormInput";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { SingleImageUpload } from "@/components/ui/SingleImageUpload";
import { Category, categoryApi } from "@/lib/api/category";
import toast from "react-hot-toast";
import Skeleton from "react-loading-skeleton";

interface Props {
  initialData?: Category | null;
  onSubmit: (formData: FormData) => Promise<void>;
  loading: boolean;
}

export function CategoryForm({ initialData, onSubmit, loading }: Props) {
  const [image, setImage] = useState<File | null>(null);
  const [existingImage, setExistingImage] = useState<string | undefined>();
  const [imageRemoved, setImageRemoved] = useState(false);
  const [parentOptions, setParentOptions] = useState<Category[]>([]);
  const [parentLoading, setParentLoading] = useState(true);

  // CRITICAL: Reset all state when initialData changes (edit different category)
  useEffect(() => {
    setImage(null);
    setExistingImage(initialData?.image);
    setImageRemoved(false);
  }, [initialData?._id]);

  useEffect(() => {
    categoryApi
      .getAll()
      .then((res) => {
        const all: Category[] = res.data?.data || res.data || [];
        const eligible = all.filter((c) => {
          const isTopLevel = !c.parentCategory;
          const isSelf = initialData && c._id === initialData._id;
          return isTopLevel && !isSelf;
        });
        setParentOptions(eligible);
      })
      .catch(() => toast.error("Failed to load parent categories"))
      .finally(() => setParentLoading(false));
  }, [initialData?._id]);

  const initialParentId =
    typeof initialData?.parentCategory === "string"
      ? initialData.parentCategory
      : initialData?.parentCategory?._id || "";

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    const formData = new FormData();
    formData.append("name", form.categoryName.value);
    formData.append("isActive", form.isActive.checked ? "true" : "false");

    const parentValue = form.parentCategory.value;
    formData.append("parentCategory", parentValue || "null");

    if (image) {
      formData.append("image", image);
    }

    if (initialData && imageRemoved && !image) {
      formData.append("removeImage", "true");
    }

    await onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <FormInput
        label="Category Name"
        name="categoryName"
        required
        defaultValue={initialData?.name}
        placeholder="e.g. Curtains"
      />

      <div className="space-y-1.5">
        <label className="text-sm font-semibold text-black/80">
          Parent Category
        </label>
        {parentLoading ? (
          <Skeleton height={48} borderRadius={12} />
        ) : (
          <select
            name="parentCategory"
            defaultValue={initialParentId}
            className="w-full px-4 py-3.5 bg-white border border-peach/40 rounded-xl text-sm focus:outline-none focus:border-orange focus:ring-[3px] focus:ring-orange/10 transition-all text-black"
          >
            <option value="">— None (top-level category) —</option>
            {parentOptions.map((cat) => (
              <option key={cat._id} value={cat._id}>
                {cat.name}
              </option>
            ))}
          </select>
        )}
        <p className="text-[11px] text-black/30">
          Leave as "None" for top-level. Pick parent to create subcategory.
        </p>
      </div>

      <SingleImageUpload
        file={image}
        onChange={setImage}
        existingImage={imageRemoved ? undefined : existingImage}
        onRemoveExisting={() => {
          setExistingImage(undefined);
          setImageRemoved(true);
        }}
      />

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

      <motion.div className="pt-2">
        <SubmitButton loading={loading}>
          {initialData ? "Update Category" : "Create Category"}
        </SubmitButton>
      </motion.div>
    </form>
  );
}
