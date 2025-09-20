import React, { createContext, useContext, useMemo } from 'react';
import { makeAutoObservable } from 'mobx';
import { LocationStore } from './LocationStore';
import { ShiftStore } from './ShiftStore';

export class UiStore {
  isLoading: boolean = false;
  constructor() {
    makeAutoObservable(this);
  }
  setLoading(loading: boolean) {
    this.isLoading = loading;
  }
}

export class RootStore {
  ui: UiStore;
  location: LocationStore;
  shift: ShiftStore;
  constructor() {
    this.ui = new UiStore();
    this.location = new LocationStore();
    this.shift = new ShiftStore();
  }
}

const StoreContext = createContext<RootStore | null>(null);

export function useRootStore(): RootStore {
  const store = useContext(StoreContext);
  if (!store) throw new Error('useRootStore must be used within StoreProvider');
  return store;
}

export function StoreProvider({
  children,
}: {
  children: React.ReactNode;
}): React.JSX.Element {
  const store = useMemo(() => new RootStore(), []);
  return (
    <StoreContext.Provider value={store}>{children}</StoreContext.Provider>
  );
}
