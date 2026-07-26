/* eslint-disable react/no-unescaped-entities */
import { ForgotPasswordForm } from "@/components/auth/ForgotPasswordForm";

export default function ForgotPasswordPage() {
  return (
    <div className="min-h-screen bg-cream flex items-center justify-center p-4">
      <div className="w-full max-w-[380px] bg-white border border-peach/20 rounded-3xl p-8 shadow-xl shadow-orange/5">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-black">Forgot Password?</h1>
          <p className="text-sm text-black/40 mt-1">
            We'll send you a reset link
          </p>
        </div>
        <ForgotPasswordForm />
      </div>
    </div>
  );
}
