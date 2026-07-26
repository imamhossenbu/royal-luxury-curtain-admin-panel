/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import { FormInput } from "@/components/ui/FormInput";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { authApi } from "@/lib/api/auth";
import toast from "react-hot-toast";

export function ChangePasswordForm() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);

    if (formData.get("newPassword") !== formData.get("confirmPassword")) {
      toast.error("Passwords don't match");
      setLoading(false);
      return;
    }

    try {
      await authApi.changePassword({
        oldPassword: formData.get("oldPassword") as string,
        newPassword: formData.get("newPassword") as string,
      });
      toast.success("Password changed");
      e.currentTarget.reset();
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <FormInput
        label="Current Password"
        name="oldPassword"
        type="password"
        required
      />
      <FormInput
        label="New Password"
        name="newPassword"
        type="password"
        required
      />
      <FormInput
        label="Confirm Password"
        name="confirmPassword"
        type="password"
        required
      />
      <SubmitButton loading={loading}>Change Password</SubmitButton>
    </form>
  );
}
