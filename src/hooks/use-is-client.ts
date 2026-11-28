import { useSyncExternalStore } from "react";

const subscribe = () => () => false;

/** False during SSR and hydration, true after hydration and on client-side renders. */
export const useIsClient = () =>
  useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );
