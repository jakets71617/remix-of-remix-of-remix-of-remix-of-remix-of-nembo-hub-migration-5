import { useSyncExternalStore } from "react";

/**
 * Daftar treatment yang dipilih untuk halaman Pesanan. Hanya hidup di tab ini
 * (sessionStorage) supaya tidak hilang saat pindah halaman; tidak ada yang
 * dikirim atau disimpan di server.
 */
const KEY = "nempo-pesanan-ggs";
const KOSONG: string[] = [];
let cache: string[] | null = null;
const listeners = new Set<() => void>();

function baca(): string[] {
  if (cache) return cache;
  try {
    const nilai: unknown = JSON.parse(sessionStorage.getItem(KEY) ?? "[]");
    cache = Array.isArray(nilai) ? nilai.filter((x): x is string => typeof x === "string") : KOSONG;
  } catch {
    cache = KOSONG;
  }
  return cache;
}

function tulis(next: string[]) {
  cache = next;
  try {
    sessionStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Penyimpanan tab diblokir: daftar tetap ada selama halaman tidak dimuat ulang.
  }
  listeners.forEach((l) => l());
}

export function tambahPesananGgs(kunci: string) {
  const now = baca();
  if (!now.includes(kunci)) tulis([...now, kunci]);
}

export function hapusPesananGgs(kunci: string[]) {
  tulis(baca().filter((k) => !kunci.includes(k)));
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => { listeners.delete(l); };
};

export const usePesananGgs = () => useSyncExternalStore(subscribe, baca, () => KOSONG);
