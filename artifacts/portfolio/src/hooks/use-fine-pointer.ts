import { useSyncExternalStore } from "react";

const QUERY = "(hover: hover) and (pointer: fine)";

export function useFinePointer() {
  return useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia(QUERY);
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
}
