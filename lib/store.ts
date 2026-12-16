"use client";
import { useEffect, useState } from "react";
function read<T>(key: string, fallback: T): T {
  try { const v = localStorage.getItem(`pt:${key}`); return v ? (JSON.parse(v) as T) : fallback; } catch { return fallback; }
}
export function save<T>(key: string, value: T) {
  try { localStorage.setItem(`pt:${key}`, JSON.stringify(value)); window.dispatchEvent(new Event("pt-store")); return true; } catch { return false; }
}
export const log = (text: string) => save("audit", [[new Date().toLocaleString(), text], ...read<string[][]>("audit", [])].slice(0, 100));
export function useStored<T>(key: string, initial: T) {
  const [value, set] = useState<T>(initial);
  useEffect(() => {
    const load = () => set(read(key, initial));
    load();
    window.addEventListener("pt-store", load);
    return () => window.removeEventListener("pt-store", load);
  }, [key]);
  return [value, (v: T) => { set(v); return save(key, v); }] as const;
}
