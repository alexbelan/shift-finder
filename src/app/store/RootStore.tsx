import React, { createContext, useContext, useMemo } from 'react';
import { makeAutoObservable } from 'mobx';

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
  location: import('./LocationStore').LocationStore;
  shift: import('./ShiftStore').ShiftStore;
  constructor() {
    this.ui = new UiStore();
    this.location = new (require('./LocationStore').LocationStore)();
    this.shift = new (require('./ShiftStore').ShiftStore)();
  }
}

const StoreContext = createContext<RootStore | null>(null);

export function useRootStore(): RootStore {
  const store = useContext(StoreContext);
  if (!store) throw new Error('useRootStore must be used within StoreProvider');
  return store;
}

export function StoreProvider({ children }: { children: React.ReactNode }): React.JSX.Element {
  const store = useMemo(() => new RootStore(), []);
  return <StoreContext.Provider value={store}>{children}</StoreContext.Provider>;
}
