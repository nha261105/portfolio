import { useSyncExternalStore } from 'react';

/**
 * The open project lives in the URL (/#projects/papers), so a case study can be shared and the
 * browser's Back button closes it.
 */
const PREFIX = '#projects/';
const listeners = new Set<() => void>();
const notifyAll = () => listeners.forEach((notify) => notify());

const read = () => {
  const { hash } = window.location;
  return hash.startsWith(PREFIX) ? hash.slice(PREFIX.length) : null;
};

const subscribe = (notify: () => void) => {
  listeners.add(notify);
  window.addEventListener('popstate', notify);
  window.addEventListener('hashchange', notify);
  return () => {
    listeners.delete(notify);
    window.removeEventListener('popstate', notify);
    window.removeEventListener('hashchange', notify);
  };
};

export const openProject = (slug: string) => {
  if (read()) history.replaceState(history.state, '', PREFIX + slug);
  else history.pushState({ project: true }, '', PREFIX + slug);
  notifyAll();
};

export const closeProject = () => {
  if (!read()) return;
  if (history.state?.project) {
    history.back(); // popstate updates the route
    return;
  }
  history.replaceState(null, '', '#projects');
  notifyAll();
};

export const useProjectRoute = () => useSyncExternalStore(subscribe, read);
