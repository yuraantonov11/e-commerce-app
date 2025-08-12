"use client";
import Image from 'next/image';
import Link from 'next/link';
import { useStore } from '@/context/StoreContext';

// Small grid card (compact)
export function ProductCardSmall({ product }) {
  const { dispatch } = useStore();
  return (
    <div className="rounded-lg border border-black/10 dark:border-white/10 p-3 flex flex-col">
      <Link href={`/product/${product.id}`} className="block">
        <div className="relative w-full aspect-square bg-black/5 dark:bg-white/5 rounded">
          {/* In real app ensure these images exist under /public/images */}
          <Image src={product.image} alt={product.name} fill className="object-cover rounded" />
        </div>
        <div className="mt-2 font-medium truncate" title={product.name}>{product.name}</div>
      </Link>
      <div className="mt-1 text-sm opacity-70">${product.price.toFixed(2)}</div>
      <button
        className="mt-3 rounded-md bg-foreground text-background px-3 py-2 text-sm hover:opacity-90 hover:cursor-pointer"
        onClick={() => { dispatch({ type: 'ADD_TO_CART', product }); dispatch({ type: 'PUSH_TOAST', message: `${product.name} added to cart` }); }}
        aria-label={`Add ${product.name} to cart`}
      >
        Add to cart
      </button>
    </div>
  );
}

// Large grid card (bigger photo)
export function ProductCardLarge({ product }) {
  const { dispatch } = useStore();
  return (
    <div className="rounded-xl border border-black/10 dark:border-white/10 p-4 flex flex-col gap-3">
      <Link href={`/product/${product.id}`} className="block">
        <div className="relative w-full aspect-[4/3] bg-black/5 dark:bg-white/5 rounded-lg">
          <Image src={product.image} alt={product.name} fill className="object-cover rounded-lg" />
        </div>
        <div className="mt-3">
          <div className="text-lg font-semibold">{product.name}</div>
          <div className="text-sm opacity-70 line-clamp-2">{product.description}</div>
        </div>
      </Link>
      <div className="flex items-center justify-between">
        <div className="text-base font-medium">${product.price.toFixed(2)}</div>
        <button
          className="rounded-md bg-foreground text-background px-3 py-2 text-sm hover:opacity-90 hover:cursor-pointer"
          onClick={() => { dispatch({ type: 'ADD_TO_CART', product }); dispatch({ type: 'PUSH_TOAST', message: `${product.name} added to cart` }); }}
        >
          Add to cart
        </button>
      </div>
    </div>
  );
}

// List view row (compact)
export function ProductListItem({ product }) {
  const { dispatch } = useStore();
  return (
    <div className="flex items-center gap-3 border-b border-black/10 dark:border-white/10 py-3">
      <Link href={`/product/${product.id}`} className="flex items-center gap-3 flex-1 min-w-0">
        <div className="relative w-16 h-16 rounded bg-black/5 dark:bg-white/5 overflow-hidden flex-shrink-0">
          <Image src={product.image} alt={product.name} fill className="object-cover" />
        </div>
        <div className="min-w-0">
          <div className="font-medium truncate">{product.name}</div>
          <div className="text-xs opacity-70 truncate">{product.category}</div>
        </div>
      </Link>
      <div className="w-24 text-right font-medium">${product.price.toFixed(2)}</div>
      <button
        className="ml-2 rounded-md bg-foreground text-background px-3 py-2 text-sm hover:opacity-90 hover:cursor-pointer"
        onClick={() => { dispatch({ type: 'ADD_TO_CART', product }); dispatch({ type: 'PUSH_TOAST', message: `${product.name} added to cart` }); }}
      >
        Add
      </button>
    </div>
  );
}
