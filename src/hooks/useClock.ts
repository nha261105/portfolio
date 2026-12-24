import { useSyncExternalStore } from 'react';

const format = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Ho_Chi_Minh', hour: '2-digit', minute: '2-digit' });

const subscribe = (notify: () => void) => {
  const timer = setInterval(notify, 5000);
  return () => clearInterval(timer);
};

/** Current time in Ho Chi Minh City, e.g. "14:20". Re-renders only when the minute changes. */
export const useClock = () => useSyncExternalStore(subscribe, () => format.format(new Date()));
