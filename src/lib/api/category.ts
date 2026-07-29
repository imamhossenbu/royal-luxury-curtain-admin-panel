import api from "@/lib/axios";

export interface Category {
  _id: string;
  name: string;
  slug: string;
  image?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export const categoryApi = {
  getAll: () => api.get("/categories"),

  create: (payload: FormData) =>
    api.post("/categories", payload, {
      headers: { "Content-Type": "multipart/form-data" },
    }),

  update: (id: string, payload: FormData) =>
    api.patch(`/categories/${id}`, payload, {
      headers: { "Content-Type": "multipart/form-data" },
    }),

  delete: (id: string) => api.delete(`/categories/${id}`),
};
