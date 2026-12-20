"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** Pages are built once, so the year is corrected in the browser. */
export function CurrentYear({ buildYear }: { buildYear: number }) {
  return useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => buildYear,
  );
}
