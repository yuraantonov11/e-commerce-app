"use client";
import { useStore } from '@/context/StoreContext';

export function AddToCartButton({ product }) {
  const { dispatch } = useStore();
  return (
    <button
      className="rounded-md bg-foreground text-background px-4 py-2 text-sm hover:opacity-90 hover:cursor-pointer w-max"
      onClick={() => { dispatch({ type: 'ADD_TO_CART', product }); dispatch({ type: 'PUSH_TOAST', message: `${product.name} added to cart` }); }}
    >
      Add to cart
    </button>
  );
}
