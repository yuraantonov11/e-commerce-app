import ProductBoard from "@/components/ProductBoard";
import { products as mockProducts } from "@/data/products";

// Home page renders list with view switcher and drag-and-drop
// For reliability in dev/SSG, we import mock data directly.
// API routes are also available at /api/products and /api/products/[id].
export default async function Home() {
  const products = mockProducts;
  return (
    <div className="flex flex-col gap-6">
      <ProductBoard products={products} />
    </div>
  );
}
