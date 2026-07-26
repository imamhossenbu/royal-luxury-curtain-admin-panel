/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthProvider";
import { FormInput } from "@/components/ui/FormInput";
import { SubmitButton } from "@/components/ui/SubmitButton";
import Link from "next/link";
import toast from "react-hot-toast";

export function LoginForm() {
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    try {
      await login(
        formData.get("email") as string,
        formData.get("password") as string,
      );
      toast.success("Welcome back!");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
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
        placeholder="••••••"
      />
      <div className="flex items-center justify-between text-sm">
        <label className="flex items-center gap-2 text-black/50">
          <input
            type="checkbox"
            className="rounded border-peach/40 text-orange focus:ring-orange"
          />
          Remember me
        </label>
        <Link
          href="/forgot-password"
          className="text-orange font-semibold hover:underline"
        >
          Forgot?
        </Link>
      </div>
      <SubmitButton loading={loading}>Sign In</SubmitButton>
    </form>
  );
}
