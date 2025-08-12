"use client";
import { useStore, ViewModes } from '@/context/StoreContext';

export default function ViewSwitcher() {
  const { state, dispatch } = useStore();
  return (
    <div className="flex items-center gap-2">
      <label className="text-sm opacity-70">View:</label>
      <div className="relative">
        <select
          className="appearance-none border rounded-md px-3 py-2 pr-8 bg-background/80 hover:bg-background/90 backdrop-blur text-sm"
          value={state.viewMode}
          onChange={(e) => dispatch({ type: 'SET_VIEW', view: e.target.value })}
        >
          <option value={ViewModes.GRID_SMALL}>Grid 4 cols (small)</option>
          <option value={ViewModes.GRID_LARGE}>Grid 2 cols (large)</option>
          <option value={ViewModes.LIST}>List</option>
        </select>
        <svg className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 size-4 opacity-70" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" /></svg>
      </div>
    </div>
  );
}
