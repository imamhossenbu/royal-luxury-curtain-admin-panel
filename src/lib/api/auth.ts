import api from "@/lib/axios";

export interface AdminProfile {
  _id: string;
  name: string;
  email: string;
  role: "super_admin" | "admin";
  image?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export const authApi = {
  login: (payload: { email: string; password: string }) =>
    api.post("/auth/login", payload),

  forgotPassword: (email: string) =>
    api.post("/auth/forgot-password", { email }),

  resetPassword: (payload: { token: string; newPassword: string }) =>
    api.post("/auth/reset-password", payload),

  changePassword: (payload: { oldPassword: string; newPassword: string }) =>
    api.post("/auth/change-password", payload),

  getMe: () => api.get("/auth/me"),

  // FormData because this may include a new profile image file, alongside
  // the plain `name` text field.
  updateProfile: (payload: FormData) => api.patch("/auth/me", payload),
};
