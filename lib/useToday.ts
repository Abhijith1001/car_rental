"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

function todayISO() {
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  return now.toISOString().slice(0, 10);
}

/** Today's local date as YYYY-MM-DD in the browser; "" while rendering on the server. */
export function useToday() {
  return useSyncExternalStore(subscribe, todayISO, () => "");
}
