import Image from 'next/image';
import { notFound } from 'next/navigation';
import { findProduct } from '@/data/products';
import { AddToCartButton } from './parts';

export default function ProductPage({ params }) {
  const { id } = params;
  const product = findProduct(id);
  if (!product) return notFound();
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="relative w-full aspect-[4/3] bg-black/5 dark:bg-white/5 rounded-lg overflow-hidden">
        <Image src={product.image} alt={product.name} fill className="object-cover" />
      </div>
      <div className="flex flex-col gap-4">
        <h1 className="text-2xl font-semibold">{product.name}</h1>
        <div className="text-lg font-medium">${product.price.toFixed(2)}</div>
        <div className="opacity-80">Category: {product.category}</div>
        <p className="leading-relaxed opacity-90">{product.description}</p>
        <AddToCartButton product={product} />
      </div>
    </div>
  );
}
