/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react/no-unescaped-entities */
"use client";

import { useState } from "react";
import { FormInput } from "@/components/ui/FormInput";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { authApi } from "@/lib/api/auth";
import { validateEmail } from "@/lib/validation";
import toast from "react-hot-toast";
import { MailCheck } from "lucide-react";
import Link from "next/link";

export function ForgotPasswordForm() {
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | undefined>(undefined);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const email = e.currentTarget.email.value;

    const validationError = validateEmail(email);
    if (validationError) {
      setError(validationError);
      return;
    }

    setError(undefined);
    setLoading(true);

    try {
      await authApi.forgotPassword(email);
      setSent(true);
      toast.success("Reset link sent to your email");
    } catch (err: any) {
      const msg = err.response?.data?.message || "Failed to send reset link";
      toast.error(msg);
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  if (sent) {
    return (
      <div className="text-center space-y-5 py-6">
        <div className="w-16 h-16 bg-orange/10 rounded-full flex items-center justify-center mx-auto">
          <MailCheck className="text-orange" size={28} />
        </div>
        <div>
          <h3 className="text-base font-bold text-black">Check your inbox</h3>
          <p className="text-sm text-black/50 mt-1">
            We've sent a password reset link to your email
          </p>
        </div>
        <Link
          href="/login"
          className="inline-block text-sm text-orange font-bold hover:underline"
        >
          Back to login
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <FormInput
        label="Email Address"
        name="email"
        type="email"
        required
        placeholder="admin@example.com"
        error={error}
      />
      <SubmitButton loading={loading}>Send Reset Link</SubmitButton>
    </form>
  );
}
