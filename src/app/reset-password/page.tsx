import { Suspense } from "react";
import { ResetPasswordForm } from "@/components/auth/ResetPasswordForm";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Reset Password — Admin Panel",
};

export default function ResetPasswordPage() {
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
          <h1 className="text-2xl font-bold text-black">New Password</h1>
          <p className="text-sm text-black/40 mt-1.5">
            Create a strong password for your account
          </p>
        </div>

        <div className="bg-white border border-peach/20 rounded-3xl p-6 md:p-8 shadow-xl shadow-orange/5">
          <Suspense fallback={<div>Loading...</div>}>
            <ResetPasswordForm />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
