import api from "@/lib/axios";

export interface Category {
  _id: string;
  name: string;
}

export const categoryApi = {
  getAll: () => api.get("/categories"),
};
