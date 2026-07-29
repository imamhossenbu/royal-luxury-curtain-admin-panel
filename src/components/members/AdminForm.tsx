/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { motion } from "framer-motion";
import { FormInput } from "@/components/ui/FormInput";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { Admin } from "@/lib/api/admin";

interface Props {
  initialData?: Admin | null;
  onSubmit: (payload: {
    name: string;
    email?: string;
    password?: string;
    role: string;
    isActive: boolean;
  }) => Promise<void>;
  loading: boolean;
}

export function AdminForm({ initialData, onSubmit, loading }: Props) {
  const isEdit = !!initialData;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    // Type-safe element access
    const getValue = (name: string): string => {
      const el = form.elements.namedItem(name) as
        | HTMLInputElement
        | HTMLSelectElement
        | null;
      return el?.value || "";
    };

    const getChecked = (name: string): boolean => {
      const el = form.elements.namedItem(name) as HTMLInputElement | null;
      return el?.checked ?? false;
    };

    const payload: any = {
      name: getValue("name"),
      role: getValue("role"),
      isActive: getChecked("isActive"),
    };

    if (!isEdit) {
      payload.email = getValue("email");
      payload.password = getValue("password");
    }

    await onSubmit(payload);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <FormInput
        label="Full Name"
        name="name"
        required
        defaultValue={initialData?.name}
        placeholder="John Doe"
      />

      {!isEdit && (
        <>
          <FormInput
            label="Email"
            name="email"
            type="email"
            required
            placeholder="admin@example.com"
          />
          <FormInput
            label="Password"
            name="password"
            type="password"
            required
            placeholder="Min 6 characters"
          />
        </>
      )}

      <div className="space-y-1.5">
        <label className="text-sm font-semibold text-black/80">Role</label>
        <select
          name="role"
          required
          defaultValue={initialData?.role || "admin"}
          className="w-full px-4 py-3.5 bg-white border border-peach/40 rounded-xl text-sm focus:outline-none focus:border-orange focus:ring-[3px] focus:ring-orange/10 transition-all text-black"
        >
          <option value="admin">Admin</option>
          <option value="super_admin">Super Admin</option>
        </select>
      </div>

      <label className="flex items-center gap-3 p-3 bg-white border border-peach/20 rounded-xl cursor-pointer">
        <input
          type="checkbox"
          name="isActive"
          defaultChecked={initialData ? initialData.isActive : true}
          className="w-5 h-5 rounded border-peach/40 text-orange focus:ring-orange/20"
        />
        <span className="text-sm font-medium text-black/70">
          Active / Can login
        </span>
      </label>

      <motion.div className="pt-2">
        <SubmitButton loading={loading}>
          {isEdit ? "Update Member" : "Create Member"}
        </SubmitButton>
      </motion.div>
    </form>
  );
}
