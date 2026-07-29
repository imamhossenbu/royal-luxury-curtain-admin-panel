/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { FormInput } from "@/components/ui/FormInput";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { authApi } from "@/lib/api/auth";
import { validatePassword } from "@/lib/validation";
import toast from "react-hot-toast";
import { CheckCircle } from "lucide-react";
import Link from "next/link";

export function ResetPasswordForm() {
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [errors, setErrors] = useState<{ password?: string; confirm?: string }>(
    {},
  );
  const searchParams = useSearchParams();
  const router = useRouter();
  const token = searchParams.get("token");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newPassword = formData.get("newPassword") as string;
    const confirmPassword = formData.get("confirmPassword") as string;

    const passError = validatePassword(newPassword);
    if (passError) {
      setErrors({ password: passError });
      return;
    }
    if (newPassword !== confirmPassword) {
      setErrors({ confirm: "Passwords do not match" });
      return;
    }
    if (!token) {
      toast.error("Invalid or missing reset token");
      return;
    }

    setErrors({});
    setLoading(true);

    try {
      await authApi.resetPassword({ token, newPassword });
      setDone(true);
      toast.success("Password reset successfully!");
      setTimeout(() => router.push("/login"), 2000);
    } catch (err: any) {
      const msg = err.response?.data?.message || "Reset failed";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  if (done) {
    return (
      <div className="text-center space-y-5 py-6">
        <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto">
          <CheckCircle className="text-green-500" size={28} />
        </div>
        <div>
          <h3 className="text-base font-bold text-black">Password Updated</h3>
          <p className="text-sm text-black/50 mt-1">Redirecting to login...</p>
        </div>
        <Link
          href="/login"
          className="inline-block text-sm text-orange font-bold hover:underline"
        >
          Go to login now
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <FormInput
        label="New Password"
        name="newPassword"
        type="password"
        required
        placeholder="Min 6 characters"
        error={errors.password}
      />
      <FormInput
        label="Confirm Password"
        name="confirmPassword"
        type="password"
        required
        placeholder="Repeat password"
        error={errors.confirm}
      />
      <SubmitButton loading={loading}>Reset Password</SubmitButton>
    </form>
  );
}
