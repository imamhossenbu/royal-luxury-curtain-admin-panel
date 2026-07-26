import { ResetPasswordForm } from "@/components/auth/ResetPasswordForm";

export default function ResetPasswordPage() {
  return (
    <div className="min-h-screen bg-cream flex items-center justify-center p-4">
      <div className="w-full max-w-[380px] bg-white border border-peach/20 rounded-3xl p-8 shadow-xl shadow-orange/5">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-black">New Password</h1>
          <p className="text-sm text-black/40 mt-1">Create a strong password</p>
        </div>
        <ResetPasswordForm />
      </div>
    </div>
  );
}
