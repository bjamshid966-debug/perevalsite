import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Format, Level, Region } from "./data";

export type SortKey = "popular" | "price" | "days" | "alt";

interface UiState {
  region: Region | "all";
  format: Format | "all";
  maxLevel: Level;
  sort: SortKey;
  openId: string | null;
  bookingRouteId: string;
  setRegion: (r: Region | "all") => void;
  setFormat: (f: Format | "all") => void;
  setMaxLevel: (l: Level) => void;
  setSort: (s: SortKey) => void;
  open: (id: string | null) => void;
  setBookingRoute: (id: string) => void;
  reset: () => void;
}

export const useUi = create<UiState>((set) => ({
  region: "all",
  format: "all",
  maxLevel: 5,
  sort: "popular",
  openId: null,
  bookingRouteId: "ala-kul",
  setRegion: (region) => set({ region }),
  setFormat: (format) => set({ format }),
  setMaxLevel: (maxLevel) => set({ maxLevel }),
  setSort: (sort) => set({ sort }),
  open: (openId) => set({ openId }),
  setBookingRoute: (bookingRouteId) => set({ bookingRouteId }),
  reset: () => set({ region: "all", format: "all", maxLevel: 5, sort: "popular" }),
}));

interface GearState {
  checked: Record<string, boolean>;
  toggle: (key: string) => void;
  clear: () => void;
}

export const useGear = create<GearState>()(
  persist(
    (set) => ({
      checked: {},
      toggle: (key) => set((s) => ({ checked: { ...s.checked, [key]: !s.checked[key] } })),
      clear: () => set({ checked: {} }),
    }),
    { name: "pereval-gear", skipHydration: true }
  )
);
