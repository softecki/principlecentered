"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};

export function useIsClient() {
  return useSyncExternalStore(noop, () => true, () => false);
}
