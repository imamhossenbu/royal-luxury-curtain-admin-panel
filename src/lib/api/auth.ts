import api from "@/lib/axios";

export const authApi = {
  login: (payload: { email: string; password: string }) =>
    api.post("/auth/login", payload),

  forgotPassword: (email: string) =>
    api.post("/auth/forgot-password", { email }),

  resetPassword: (payload: { token: string; newPassword: string }) =>
    api.post("/auth/reset-password", payload),

  changePassword: (payload: { oldPassword: string; newPassword: string }) =>
    api.post("/auth/change-password", payload),
};
