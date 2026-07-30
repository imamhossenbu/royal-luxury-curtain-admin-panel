/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import { authApi } from "@/lib/api/auth";
import toast from "react-hot-toast";

interface Admin {
  name: string;
  email: string;
  role: string;
  image?: string;
}

interface AuthContextType {
  admin: Admin | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  // Merges partial changes (e.g. new name/image from the profile page) into
  // both the live context state AND localStorage, in one call — this is
  // what makes the Topbar (and anything else reading `admin` via useAuth())
  // update immediately without a page reload.
  updateAdminData: (partial: Partial<Admin>) => void;
  loading: boolean;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [admin, setAdmin] = useState<Admin | null>(null);
  const [loading, setLoading] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  // Hydrate from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem("admin");
      const token = localStorage.getItem("admin_token");
      if (saved && token) {
        setAdmin(JSON.parse(saved));
      }
    } catch (e) {
      console.error("Auth hydrate error:", e);
      localStorage.clear();
      Cookies.remove("admin_token");
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    try {
      const res = await authApi.login({ email, password });

      // Backend response: { success: true, data: { accessToken, admin } }
      const result = res.data?.data;

      if (!result?.accessToken) {
        toast.error("Invalid server response");
        return false;
      }

      const { accessToken, admin: adminData } = result;

      // Save token
      localStorage.setItem("admin_token", accessToken);
      Cookies.set("admin_token", accessToken, { expires: 7 });

      // Save admin info
      localStorage.setItem("admin", JSON.stringify(adminData));
      setAdmin(adminData);

      toast.success(`Welcome back, ${adminData.name}!`);
      router.push("/dashboard");
      return true;
    } catch (err: any) {
      const msg =
        err.response?.data?.message || "Login failed. Check credentials.";
      toast.error(msg);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("admin_token");
    localStorage.removeItem("admin");
    Cookies.remove("admin_token");
    setAdmin(null);
    toast.success("Logged out");
    router.push("/login");
  };

  const updateAdminData = (partial: Partial<Admin>) => {
    setAdmin((prev) => {
      const next = { ...(prev as Admin), ...partial };
      localStorage.setItem("admin", JSON.stringify(next));
      return next;
    });
  };

  return (
    <AuthContext.Provider
      value={{ admin, login, logout, updateAdminData, loading, isLoading }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be inside AuthProvider");
  return ctx;
};
