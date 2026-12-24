import { useSyncExternalStore } from 'react';

/** Minimal shared value for state that several distant components read (theme, palette, toast). */
export const createStore = <T>(initial: T) => {
  let value = initial;
  const listeners = new Set<() => void>();
  return {
    get: () => value,
    set: (next: T) => {
      value = next;
      listeners.forEach((notify) => notify());
    },
    subscribe: (notify: () => void) => {
      listeners.add(notify);
      return () => {
        listeners.delete(notify);
      };
    },
  };
};

export type Store<T> = ReturnType<typeof createStore<T>>;

export const useStore = <T>(store: Store<T>): T => useSyncExternalStore(store.subscribe, store.get);
