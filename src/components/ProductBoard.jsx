"use client";
import {useEffect, useMemo, useState} from 'react';
import {ProductCardLarge, ProductCardSmall, ProductListItem} from '@/components/ProductCards';
import ViewSwitcher from '@/components/ViewSwitcher';
import {useStore, ViewModes} from '@/context/StoreContext';

// Drag-and-drop reordering by product id
export default function ProductBoard({ products }) {
  const { state, dispatch } = useStore();
  const [dragId, setDragId] = useState(null);

  useEffect(() => {
    dispatch({ type: 'INIT_PRODUCTS', products });
  }, [dispatch, products]);

  const productMap = useMemo(() => {
    return new Map(products.map((p) => [p.id, p]));
  }, [products]);

  const orderedProducts = useMemo(() => {
    const ids = state.order.length ? state.order : products.map((p) => p.id);
    return ids.map((id) => productMap.get(id)).filter(Boolean);
  }, [state.order, productMap, products]);

  function onDragStart(e, id) {
    setDragId(id);
    e.dataTransfer.setData('text/plain', id);
    e.dataTransfer.effectAllowed = 'move';
  }

  function onDragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  }

  function onDrop(e, id) {
    e.preventDefault();
    const sourceId = dragId || e.dataTransfer.getData('text/plain');
    if (!sourceId || sourceId === id) return;
    const ids = (state.order.length ? state.order : products.map((p) => p.id)).slice();
    const from = ids.indexOf(sourceId);
    const to = ids.indexOf(id);
    if (from === -1 || to === -1) return;
    ids.splice(to, 0, ids.splice(from, 1)[0]);
    dispatch({ type: 'REORDER', order: ids });
  }

  function renderItem(p) {
    const commonProps = {
      draggable: true,
      onDragStart: (e) => onDragStart(e, p.id),
      onDragOver,
      onDrop: (e) => onDrop(e, p.id),
    };
    switch (state.viewMode) {
      case ViewModes.GRID_LARGE:
        return (
          <div key={p.id} {...commonProps} className="cursor-move">
            <ProductCardLarge product={p} />
          </div>
        );
      case ViewModes.LIST:
        return (
          <div key={p.id} {...commonProps} className="cursor-move">
            <ProductListItem product={p} />
          </div>
        );
      case ViewModes.GRID_SMALL:
      default:
        return (
          <div key={p.id} {...commonProps} className="cursor-move">
            <ProductCardSmall product={p} />
          </div>
        );
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <h1 className="text-2xl font-semibold">Products</h1>
        <div className="flex items-center gap-4">
          <Filters products={products} />
          <ViewSwitcher />
        </div>
      </div>
      {state.viewMode === ViewModes.LIST ? (
        <div className="rounded-lg border border-black/10 dark:border-white/10 divide-y divide-black/10 dark:divide-white/10">
          {orderedProducts.filter(filterPredicate(state.filter)).map(renderItem)}
        </div>
      ) : (
        <div
          className={
            state.viewMode === ViewModes.GRID_LARGE
              ? 'grid grid-cols-1 sm:grid-cols-2 gap-4'
              : 'grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'
          }
        >
          {orderedProducts.filter(filterPredicate(state.filter)).map(renderItem)}
        </div>
      )}
      <p className="text-xs opacity-60">Tip: drag any item to reorder. Your order persists while the app is running.</p>
    </div>
  );
}

function filterPredicate(filter) {
  return (p) => {
    if (!p) return false;
    if (filter.category && filter.category !== 'All' && p.category !== filter.category) return false;
    if (typeof filter.minPrice === 'number' && filter.minPrice > 0 && p.price < filter.minPrice) return false;
    if (typeof filter.maxPrice === 'number' && filter.maxPrice > 0 && p.price > filter.maxPrice) return false;
    return true;
  };
}

function Filters({ products }) {
  const { state, dispatch } = useStore();
  const [open, setOpen] = useState(false);
  const categories = useMemo(() => ['All', ...Array.from(new Set(products.map((p) => p.category)))], [products]);
  const prices = useMemo(() => products.map(p => p.price), [products]);
  const minSeen = useMemo(() => Math.floor(Math.min(...prices, 0)), [prices]);
  const maxSeen = useMemo(() => Math.ceil(Math.max(...prices, 0)), [prices]);

  // Ensure min <= max when user types. Accept null to clear the filter.
  function setMin(val) {
    if (val === null) {
      dispatch({ type: 'SET_FILTER', filter: { minPrice: null } });
      return;
    }
    const min = Math.max(0, val);
    let max = state.filter.maxPrice;
    if (typeof max === 'number' && max > 0 && min > max) max = min;
    const patch = { minPrice: min };
    if (typeof max === 'number') patch.maxPrice = max;
    dispatch({ type: 'SET_FILTER', filter: patch });
  }
  function setMax(val) {
    if (val === null) {
      dispatch({ type: 'SET_FILTER', filter: { maxPrice: null } });
      return;
    }
    let max = Math.max(0, val);
    const min = state.filter.minPrice;
    if (typeof min === 'number' && min > 0 && max < min) max = min;
    dispatch({ type: 'SET_FILTER', filter: { maxPrice: max } });
  }

  return (
    <div className="w-full sm:w-auto">
      {/* Mobile: toggle button */}
      <div className="sm:hidden">
        <button
          type="button"
          className="w-full rounded-md border border-black/10 dark:border-white/10 px-3 py-2 text-sm flex items-center justify-between"
          onClick={() => setOpen(!open)}
        >
          <span>Filters</span>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={`size-4 transition-transform ${open ? 'rotate-180' : ''}`}>
            <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
          </svg>
        </button>
        {open && (
          <div className="mt-2 rounded-md border border-black/10 dark:border-white/10 p-3 flex flex-col gap-3">
            <CategorySelect categories={categories} value={state.filter.category} onChange={(v) => dispatch({ type: 'SET_FILTER', filter: { category: v } })} />
            <PriceInputs
              min={state.filter.minPrice}
              max={state.filter.maxPrice}
              minSeen={minSeen}
              maxSeen={maxSeen}
              onMinChange={setMin}
              onMaxChange={setMax}
            />
          </div>
        )}
      </div>
      {/* Desktop: inline controls */}
      <div className="hidden sm:flex items-center gap-3">
        <CategorySelect categories={categories} value={state.filter.category} onChange={(v) => dispatch({ type: 'SET_FILTER', filter: { category: v } })} />
        <PriceInputs
          min={state.filter.minPrice}
          max={state.filter.maxPrice}
          minSeen={minSeen}
          maxSeen={maxSeen}
          onMinChange={setMin}
          onMaxChange={setMax}
        />
      </div>
    </div>
  );
}

function CategorySelect({ categories, value, onChange }) {
  return (
    <div className="relative">
      <select
        className="appearance-none border rounded-md px-3 py-2 pr-8 bg-background/80 hover:bg-background/90 backdrop-blur text-sm"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {categories.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>
      <svg className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 size-4 opacity-70" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" /></svg>
    </div>
  );
}

function PriceInputs({ min, max, minSeen, maxSeen, onMinChange, onMaxChange }) {
  const [minText, setMinText] = useState(min ?? '');
  const [maxText, setMaxText] = useState(max ?? '');

  useEffect(() => { setMinText(min ?? ''); }, [min]);
  useEffect(() => { setMaxText(max ?? ''); }, [max]);

  function handleMin(e) {
    const v = e.target.value;
    setMinText(v);
    if (v === '') onMinChange(null);
    else onMinChange(Number(v));
  }
  function handleMax(e) {
    const v = e.target.value;
    setMaxText(v);
    if (v === '') onMaxChange(null);
    else onMaxChange(Number(v));
  }

  return (
    <div className="flex items-center gap-2">
      <label className="text-sm opacity-70">Price:</label>
      <input
        type="number"
        min={0}
        max={maxSeen}
        step={1}
        inputMode="numeric"
        pattern="[0-9]*"
        placeholder="Min"
        value={minText}
        onChange={handleMin}
        className="w-24 border rounded-md px-3 py-2 bg-transparent text-sm"
        aria-label="Min price"
      />
      <span className="opacity-60">–</span>
      <input
        type="number"
        min={0}
        max={maxSeen}
        step={1}
        inputMode="numeric"
        pattern="[0-9]*"
        placeholder="Max"
        value={maxText}
        onChange={handleMax}
        className="w-24 border rounded-md px-3 py-2 bg-transparent text-sm"
        aria-label="Max price"
      />
    </div>
  );
}
