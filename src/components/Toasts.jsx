"use client";
import { useEffect } from 'react';
import { useStore } from '@/context/StoreContext';

// Toasts appear bottom-right and auto-hide after 2.5s
export default function Toasts() {
  const { state, dispatch } = useStore();

  useEffect(() => {
    // Auto dismiss logic for new toasts
    const timers = state.toasts.map((t) =>
      setTimeout(() => dispatch({ type: 'REMOVE_TOAST', id: t.id }), 2500)
    );
    return () => timers.forEach(clearTimeout);
  }, [state.toasts, dispatch]);

  if (!state.toasts.length) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-[90vw] sm:max-w-sm">
      {state.toasts.map((t) => (
        <div
          key={t.id}
          className="rounded-md bg-foreground text-background px-3 py-2 text-sm shadow-md/50 shadow-black/20 dark:shadow-white/10"
          role="status"
          aria-live="polite"
        >
          {t.message}
        </div>
      ))}
    </div>
  );
}
