/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthProvider";
import { FormInput } from "@/components/ui/FormInput";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { adminApi } from "@/lib/api/admin";
import toast from "react-hot-toast";

export function ProfileUpdateForm() {
  const { admin } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    try {
      await adminApi.updateProfile({
        name: formData.get("name") as string,
        email: formData.get("email") as string,
      });
      toast.success("Profile updated");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Update failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <FormInput label="Name" name="name" defaultValue={admin?.name} required />
      <FormInput
        label="Email"
        name="email"
        type="email"
        defaultValue={admin?.email}
        required
      />
      <SubmitButton loading={loading}>Save Changes</SubmitButton>
    </form>
  );
}
