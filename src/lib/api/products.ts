// import api from "@/lib/axios";

// export interface Product {
//   _id: string;
//   name: string;
//   slug: string;
//   description: string;
//   salePrice: number;
//   oldPrice?: number;
//   sizes: string[];
//   images: string[];
//   video?: string;
//   category: string;
//   subCategory?: string | null;
//   whatsappNumber?: string;
//   isFeatured: boolean;
//   isActive: boolean;
//   createdAt: string;
//   updatedAt: string;
// }

// export const productApi = {
//   getAll: () => api.get("/products"),
//   getById: (id: string) => api.get(`/products/${id}`),

//   create: (payload: FormData) =>
//     api.post("/products", payload, {
//       headers: { "Content-Type": "multipart/form-data" },
//     }),

//   update: (id: string, payload: FormData) =>
//     api.patch(`/products/${id}`, payload, {
//       headers: { "Content-Type": "multipart/form-data" },
//     }),

//   delete: (id: string) => api.delete(`/products/${id}`),
// };

import api from "@/lib/axios";

export interface Product {
  _id: string;
  name: string;
  slug: string;
  description: string;
  salePrice: number;
  oldPrice?: number;
  sizes: string[];
  images: string[];
  video?: string;
  category: string;
  subCategory?: string | null;
  whatsappNumber?: string;
  isFeatured: boolean;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export const productApi = {
  getAll: () => api.get("/products"),
  getById: (id: string) => api.get(`/products/${id}`),

  create: (payload: FormData) =>
    api.post("/products", payload, {
      headers: { "Content-Type": undefined },
    }),

  update: (id: string, payload: FormData) =>
    api.patch(`/products/${id}`, payload, {
      headers: { "Content-Type": undefined },
    }),

  delete: (id: string) => api.delete(`/products/${id}`),
};
