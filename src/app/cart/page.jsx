"use client";
import Link from 'next/link';
import { useStore } from '@/context/StoreContext';

export default function CartPage() {
  const { cartItems, totalPrice, dispatch } = useStore();

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold">Your Cart</h1>
      {cartItems.length === 0 ? (
        <div className="opacity-80">
          Cart is empty. <Link className="underline" href="/">Go shopping</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 rounded-lg border border-black/10 dark:border-white/10 divide-y divide-black/10 dark:divide-white/10">
            {cartItems.map(({ product, qty }) => (
              <div key={product.id} className="flex items-center gap-4 p-4">
                <div className="flex-1">
                  <div className="font-medium">{product.name}</div>
                  <div className="text-sm opacity-70">${product.price.toFixed(2)} · {product.category}</div>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min={0}
                    value={qty}
                    onChange={(e) => dispatch({ type: 'SET_QTY', id: product.id, qty: Number(e.target.value) })}
                    className="w-20 border rounded px-2 py-1 bg-transparent"
                  />
                  <button
                    className="text-sm underline opacity-80"
                    onClick={() => dispatch({ type: 'REMOVE_FROM_CART', id: product.id })}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="rounded-lg border border-black/10 dark:border-white/10 p-4 h-max">
            <div className="text-lg font-semibold">Summary</div>
            <div className="mt-2 flex items-center justify-between">
              <span>Total</span>
              <span className="font-medium">${totalPrice.toFixed(2)}</span>
            </div>
            <button
              className="mt-4 w-full rounded-md bg-foreground text-background px-4 py-2 text-sm hover:opacity-90"
              onClick={() => {
                alert('Checkout simulated. Thank you!');
                dispatch({ type: 'CLEAR_CART' });
              }}
            >
              Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
