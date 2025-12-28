"use client";

import { Player } from "@/types/Player";
import { create } from "zustand";

type AuthState = {
  player: Player | null;
  isLoggedIn: boolean;

  login: (player: Player) => void;
  logout: () => void;
  // hydrate: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  player: null,
  isLoggedIn: false,

  login: (player) => {
    set({ player, isLoggedIn: true });
    // setPlayerInStorage(JSON.stringify(player));
  },

  logout: () => {
    set({ player: null, isLoggedIn: false });
    // removePlayerFromStorage();
  },

  // hydrate: () => {
  //   const storedPlayer = getPlayerFromStorage();
  //   if (storedPlayer) {
  //     const player = JSON.parse(storedPlayer);
  //     set({ player, isLoggedIn: true });
  //   }
  // },
}));
