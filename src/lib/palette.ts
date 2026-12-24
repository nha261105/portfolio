import { createStore } from './store';

/** Whether the Ctrl+K palette is open. */
export const paletteStore = createStore(false);

export const isMac = /mac|iphone|ipad/i.test(navigator.userAgent);
