import { LoginForm } from "@/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-cream flex items-center justify-center p-4">
      <div className="w-full max-w-[380px] bg-white border border-peach/20 rounded-3xl p-8 shadow-xl shadow-orange/5">
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-orange rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-black font-bold text-xl">A</span>
          </div>
          <h1 className="text-2xl font-bold text-black">Welcome Back</h1>
          <p className="text-sm text-black/40 mt-1">Sign in to admin panel</p>
        </div>
        <LoginForm />
      </div>
    </div>
  );
}
