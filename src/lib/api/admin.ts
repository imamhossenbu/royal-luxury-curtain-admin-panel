import api from "@/lib/axios";

export interface Admin {
  _id: string;
  name: string;
  email: string;
  role: "super_admin" | "admin";
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export const adminApi = {
  getAll: () => api.get("/admins"),
  getById: (id: string) => api.get(`/admins/${id}`),

  create: (payload: {
    name: string;
    email: string;
    password: string;
    role?: string;
  }) => api.post("/admins", payload),

  update: (
    id: string,
    payload: { name?: string; role?: string; isActive?: boolean },
  ) => api.patch(`/admins/${id}`, payload),

  // No real delete — backend does soft delete (isActive: false)
  // We use update for deactivation
};
