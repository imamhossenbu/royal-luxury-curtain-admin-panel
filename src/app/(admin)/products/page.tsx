import { ProductListClient } from "@/components/products/ProductListClient";

export const metadata = {
  title: "Products — Admin Panel",
};

export default function ProductsPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-5">
      <div className="md:hidden">
        <h2 className="text-xl font-bold text-black">Products</h2>
        <p className="text-sm text-black/40 mt-0.5">Manage your inventory</p>
      </div>
      <div className="hidden md:block mb-2">
        <h2 className="text-2xl font-bold text-black">Products</h2>
        <p className="text-sm text-black/40 mt-1">
          Manage your store inventory
        </p>
      </div>
      <ProductListClient />
    </div>
  );
}
