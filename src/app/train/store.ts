import { useSyncExternalStore } from "react";
import type { Exhibit } from "./data";

function createStore<T>(initial: T) {
  let value = initial;
  const listeners = new Set<() => void>();
  return {
    initial,
    get: () => value,
    set(next: T) {
      if (Object.is(next, value)) return;
      value = next;
      listeners.forEach((l) => l());
    },
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
  };
}

type Store<T> = ReturnType<typeof createStore<T>>;

export const sectionStore = createStore(0);
export const pausedStore = createStore(false);
export const exhibitStore = createStore<Exhibit | null>(null);

export function useStore<T>(store: Store<T>) {
  return useSyncExternalStore(store.subscribe, store.get, () => store.initial);
}

export type JumpTarget = number | { exhibit: string };

type Jump = (target: JumpTarget) => HTMLElement | null;

let jumpImpl: Jump | null = null;

export function registerJump(fn: Jump) {
  jumpImpl = fn;
  return () => {
    if (jumpImpl === fn) jumpImpl = null;
  };
}

export function jumpTo(section: number) {
  return jumpImpl?.(section) ?? null;
}

export function jumpToExhibit(id: string) {
  return jumpImpl?.({ exhibit: id }) ?? null;
}
