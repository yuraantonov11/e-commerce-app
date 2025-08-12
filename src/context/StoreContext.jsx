"use client";
import { createContext, useContext, useMemo, useReducer } from 'react';

// Types of view modes supported on the Home page
export const ViewModes = {
  GRID_SMALL: 'grid-small',
  GRID_LARGE: 'grid-large',
  LIST: 'list',
};

const initialState = {
  cart: {}, // { [productId]: { product, qty } }
  viewMode: ViewModes.GRID_SMALL,
  order: [], // product ordering (ids) controlled by drag-and-drop
  filter: { category: 'All', minPrice: null, maxPrice: null },
  toasts: [], // { id, message }
};

function reducer(state, action) {
  switch (action.type) {
    case 'INIT_PRODUCTS': {
      const ids = action.products.map((p) => p.id);
      // Preserve existing order if already set; otherwise initialize
      const order = state.order.length ? state.order : ids;
      return { ...state, order };
    }
    case 'ADD_TO_CART': {
      const { product, qty = 1 } = action;
      const current = state.cart[product.id]?.qty || 0;
      return {
        ...state,
        cart: {
          ...state.cart,
          [product.id]: { product, qty: current + qty },
        },
      };
    }
    case 'REMOVE_FROM_CART': {
      const id = action.id;
      const newCart = { ...state.cart };
      delete newCart[id];
      return { ...state, cart: newCart };
    }
    case 'SET_QTY': {
      const { id, qty } = action;
      if (qty <= 0) {
        const newCart = { ...state.cart };
        delete newCart[id];
        return { ...state, cart: newCart };
      }
      return {
        ...state,
        cart: { ...state.cart, [id]: { ...state.cart[id], qty } },
      };
    }
    case 'CLEAR_CART':
      return { ...state, cart: {} };
    case 'SET_VIEW':
      return { ...state, viewMode: action.view };
    case 'REORDER': {
      return { ...state, order: action.order }; // order is array of ids
    }
    case 'SET_FILTER':
      return { ...state, filter: { ...state.filter, ...action.filter } };
    case 'PUSH_TOAST': {
      const id = action.id || Math.random().toString(36).slice(2);
      const msg = action.message;
      return { ...state, toasts: [...state.toasts, { id, message: msg }] };
    }
    case 'REMOVE_TOAST': {
      const id = action.id;
      return { ...state, toasts: state.toasts.filter(t => t.id !== id) };
    }
    default:
      return state;
  }
}

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const value = useMemo(() => {
    const items = Object.values(state.cart);
    const totalQty = items.reduce((s, it) => s + it.qty, 0);
    const totalPrice = items.reduce((s, it) => s + it.qty * it.product.price, 0);
    return {
      state,
      dispatch,
      cartItems: items,
      totalQty,
      totalPrice,
    };
  }, [state]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
