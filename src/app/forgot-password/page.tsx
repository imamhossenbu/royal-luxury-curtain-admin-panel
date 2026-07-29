/* eslint-disable react/no-unescaped-entities */
import { ForgotPasswordForm } from "@/components/auth/ForgotPasswordForm";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Forgot Password — Admin Panel",
};

export default function ForgotPasswordPage() {
  return (
    <div className="min-h-screen bg-cream flex items-center justify-center p-4 md:p-6">
      <div className="w-full max-w-[400px]">
        <div className="mb-6">
          <Link
            href="/login"
            className="inline-flex items-center gap-2 text-sm text-black/40 hover:text-orange transition-colors font-medium"
          >
            <ArrowLeft size={16} />
            Back to login
          </Link>
        </div>

        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-black">Forgot Password?</h1>
          <p className="text-sm text-black/40 mt-1.5">
            Enter your email and we'll send you a reset link
          </p>
        </div>

        <div className="bg-white border border-peach/20 rounded-3xl p-6 md:p-8 shadow-xl shadow-orange/5">
          <ForgotPasswordForm />
        </div>
      </div>
    </div>
  );
}
