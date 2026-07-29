import { CategoryListClient } from "@/components/category/CategoryListClient";

export const metadata = {
  title: "Categories — Admin Panel",
};

export default function CategoryPage() {
  return (
    <div className="max-w-5xl mx-auto space-y-5">
      <div className="md:hidden">
        <h2 className="text-xl font-bold text-black">Categories</h2>
        <p className="text-sm text-black/40 mt-0.5">
          Manage product categories
        </p>
      </div>
      <div className="hidden md:block mb-2">
        <h2 className="text-2xl font-bold text-black">Categories</h2>
        <p className="text-sm text-black/40 mt-1">Organize your products</p>
      </div>
      <CategoryListClient />
    </div>
  );
}
