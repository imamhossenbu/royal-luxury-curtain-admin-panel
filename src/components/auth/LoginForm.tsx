/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthProvider";
import { FormInput } from "@/components/ui/FormInput";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { validateEmail, validatePassword } from "@/lib/validation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";

export function LoginForm() {
  const { login, isLoading } = useAuth();
  const [errors, setErrors] = useState<{
    email?: string;
    password?: string;
    general?: string;
  }>({});

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    const emailErr = validateEmail(email);
    const passErr = validatePassword(password);

    if (emailErr || passErr) {
      setErrors({
        email: emailErr || undefined,
        password: passErr || undefined,
      });
      return;
    }

    setErrors({});

    try {
      const ok = await login(email, password);
      if (!ok) {
        const message = "Invalid email or password";
        setErrors({ general: message });
        toast.error(message);
      }
    } catch (err: any) {
      // In case `login()` throws instead of returning false (e.g. a network
      // error, or the backend's actual message like "This admin account is
      // deactivated") — surface whatever the backend actually said instead
      // of a generic message.
      const message =
        err?.response?.data?.message ||
        "Something went wrong. Please try again.";
      setErrors({ general: message });
      toast.error(message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <AnimatePresence>
        {errors.general && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-600 font-semibold text-center"
          >
            {errors.general}
          </motion.div>
        )}
      </AnimatePresence>

      <FormInput
        label="Email"
        name="email"
        type="email"
        required
        placeholder="admin@example.com"
        error={errors.email}
      />
      <FormInput
        label="Password"
        name="password"
        type="password"
        required
        placeholder="••••••"
        error={errors.password}
      />

      <div className="flex items-center justify-between text-sm">
        <label className="flex items-center gap-2 text-black/50 cursor-pointer">
          <input
            type="checkbox"
            name="remember"
            className="w-4 h-4 rounded border-peach/40 text-orange"
          />
          <span className="text-xs md:text-sm">Remember me</span>
        </label>
        <Link
          href="/forgot-password"
          className="text-xs md:text-sm text-orange font-bold hover:underline"
        >
          Forgot?
        </Link>
      </div>

      <SubmitButton loading={isLoading}>Sign In</SubmitButton>
    </form>
  );
}
