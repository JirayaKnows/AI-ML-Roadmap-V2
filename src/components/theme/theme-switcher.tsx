"use client";

import { useEffect, useSyncExternalStore } from "react";
import { Monitor, Moon, Sun } from "lucide-react";

const KEY = "roadmap-theme";
const order = ["system", "light", "dark"] as const;
type Theme = (typeof order)[number];
const listeners = new Set<() => void>();
let memory: Theme = "system";

function read(): Theme {
  try {
    const stored = localStorage.getItem(KEY) ?? localStorage.getItem("theme");
    return order.includes(stored as Theme) ? (stored as Theme) : memory;
  } catch {
    return memory;
  }
}

function apply(theme: Theme) {
  const light = theme === "light" || (theme === "system" && window.matchMedia("(prefers-color-scheme: light)").matches);
  document.documentElement.dataset.theme = light ? "light" : "dark";
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
};

export function ThemeSwitcher() {
  const theme = useSyncExternalStore(subscribe, read, () => "system" as Theme);

  useEffect(() => {
    apply(theme);
    const media = window.matchMedia("(prefers-color-scheme: light)");
    const change = () => apply(read());
    media.addEventListener("change", change);
    return () => media.removeEventListener("change", change);
  }, [theme]);

  const next = order[(order.indexOf(theme) + 1) % order.length];
  const Icon = theme === "system" ? Monitor : theme === "light" ? Sun : Moon;

  return (
    <button
      className="btn !min-h-10 !px-2.5"
      aria-label={`Theme: ${theme}. Switch to ${next}`}
      title={`Theme: ${theme}`}
      onClick={() => {
        memory = next;
        try {
          localStorage.setItem(KEY, next);
          localStorage.removeItem("theme");
        } catch {}
        apply(next);
        listeners.forEach((listener) => listener());
      }}
    >
      <Icon size={17} />
    </button>
  );
}
