/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import { FormInput } from "@/components/ui/FormInput";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { authApi } from "@/lib/api/auth";
import toast from "react-hot-toast";
import Link from "next/link";

export function ForgotPasswordForm() {
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    try {
      await authApi.forgotPassword(e.currentTarget.email.value);
      setSent(true);
      toast.success("Reset link sent");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed");
    } finally {
      setLoading(false);
    }
  };

  if (sent) {
    return (
      <div className="text-center space-y-4 py-4">
        <div className="w-14 h-14 bg-orange/10 rounded-full flex items-center justify-center mx-auto text-2xl">
          📧
        </div>
        <p className="text-sm text-black/60">
          Check your inbox for the reset link.
        </p>
        <Link
          href="/login"
          className="text-orange font-semibold text-sm hover:underline"
        >
          Back to login
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <FormInput label="Email" name="email" type="email" required />
      <SubmitButton loading={loading}>Send Reset Link</SubmitButton>
      <p className="text-center text-sm text-black/40">
        <Link
          href="/login"
          className="text-orange font-semibold hover:underline"
        >
          Back to login
        </Link>
      </p>
    </form>
  );
}
