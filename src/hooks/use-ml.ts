"use client";

import { useSyncExternalStore } from "react";
import { mlStore } from "@/lib/ml-store";

export const useMl = () => useSyncExternalStore(mlStore.subscribe, mlStore.get, mlStore.server);
