import { LoginForm } from "@/components/auth/LoginForm";
import { Package } from "lucide-react";

export const metadata = {
  title: "Login — Admin Panel",
};

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-cream flex items-center justify-center p-4">
      <div className="w-full max-w-[380px]">
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-orange rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-orange/20">
            <Package className="text-black" size={28} strokeWidth={2.5} />
          </div>
          <h1 className="text-2xl font-bold text-black">Welcome Back</h1>
          <p className="text-sm text-black/40 mt-1">Sign in to admin panel</p>
        </div>

        <div className="bg-white border border-peach/20 rounded-3xl p-6 md:p-8 shadow-xl shadow-orange/5">
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
