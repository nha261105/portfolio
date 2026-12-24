import { createStore } from './store';

export const toastStore = createStore<{ id: number; text: string } | null>(null);

let timer: ReturnType<typeof setTimeout> | undefined;
let nextId = 0;

/** Show a short confirmation at the bottom of the screen. */
export const showToast = (text: string) => {
  clearTimeout(timer);
  toastStore.set({ id: ++nextId, text });
  timer = setTimeout(() => toastStore.set(null), 2200);
};
