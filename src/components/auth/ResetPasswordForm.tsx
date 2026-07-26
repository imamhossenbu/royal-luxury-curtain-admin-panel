/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { FormInput } from "@/components/ui/FormInput";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { authApi } from "@/lib/api/auth";
import toast from "react-hot-toast";

export function ResetPasswordForm() {
  const [loading, setLoading] = useState(false);
  const searchParams = useSearchParams();
  const router = useRouter();
  const token = searchParams.get("token");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!token) return toast.error("Invalid token");
    setLoading(true);
    try {
      await authApi.resetPassword({
        token,
        newPassword: e.currentTarget.newPassword.value,
      });
      toast.success("Password reset! Please login.");
      router.push("/login");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Reset failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <FormInput
        label="New Password"
        name="newPassword"
        type="password"
        required
        placeholder="Min 6 characters"
      />
      <SubmitButton loading={loading}>Reset Password</SubmitButton>
    </form>
  );
}
