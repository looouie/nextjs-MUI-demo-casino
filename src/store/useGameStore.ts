"use client";

import { create } from "zustand";

type GameState = {
  selectedGameName: string | null;
  selectedGameId: string | null;

  selectGame: (id: string, name: string) => void;
  clearGame: () => void;
};

export const useGameStore = create<GameState>((set) => ({
  selectedGameName: null,
  selectedGameId: null,

  selectGame: (id, name) =>
    set({
      selectedGameId: id,
      selectedGameName: name,
    }),

  clearGame: () =>
    set({
      selectedGameId: null,
      selectedGameName: null,
    }),
}));
