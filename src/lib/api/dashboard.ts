import api from "@/lib/axios";

export interface RecentProduct {
  _id: string;
  name: string;
  images: string[];
  salePrice: number;
  isActive: boolean;
  createdAt: string;
}

export interface DashboardStats {
  totalProducts: number;
  totalCategories: number;
  recentProducts: RecentProduct[];
}

export const dashboardApi = {
  getStats: () => api.get("/dashboard/stats"),
};
