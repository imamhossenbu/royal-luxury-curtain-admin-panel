import api from "@/lib/axios";

export interface Category {
  _id: string;
  name: string;
  slug: string;
  image?: string;
  parentCategory?: string | { _id: string; name: string; slug: string } | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CategoryTreeNode extends Category {
  subCategories: Category[];
}

export const categoryApi = {
  getAll: () => api.get("/categories"),
  getTree: () => api.get("/categories/tree"),
  getAdminTree: () => api.get("/categories/tree/admin"),
  getById: (id: string) => api.get(`/categories/${id}`),

  create: (payload: FormData) =>
    api.post("/categories", payload, {
      headers: { "Content-Type": undefined }, // Browser will set multipart boundary
    }),

  update: (id: string, payload: FormData) =>
    api.patch(`/categories/${id}`, payload, {
      headers: { "Content-Type": undefined },
    }),

  delete: (id: string) => api.delete(`/categories/${id}`),
};
