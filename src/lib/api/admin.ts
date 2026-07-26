import api from "@/lib/axios";

export const adminApi = {
  getProfile: () => api.get("/admin/profile"),
  updateProfile: (payload: { name?: string; email?: string }) =>
    api.patch("/admin/profile", payload),
};
