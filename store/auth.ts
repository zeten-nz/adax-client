"use client";

import { create } from "zustand";
import { User } from "@/types";

interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  setAuth: (user: User, token: string) => void;
  logout: () => void;
  setLoading: (loading: boolean) => void;
  hydrate: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isLoading: false,

  setAuth: (user, token) => {
    localStorage.setItem("adax_token", token);
    localStorage.setItem("adax_user", JSON.stringify(user));
    set({ user, token });
  },

  logout: () => {
    localStorage.removeItem("adax_token");
    localStorage.removeItem("adax_user");
    set({ user: null, token: null });
  },

  setLoading: (loading) => set({ isLoading: loading }),

  hydrate: () => {
    if (typeof window === "undefined") return;
    const token = localStorage.getItem("adax_token");
    const userRaw = localStorage.getItem("adax_user");
    if (token && userRaw) {
      try {
        const user = JSON.parse(userRaw) as User;
        set({ user, token });
      } catch {
        localStorage.removeItem("adax_token");
        localStorage.removeItem("adax_user");
      }
    }
  },
}));
