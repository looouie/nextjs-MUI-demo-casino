"use client";

import GameCard from "@/components/GameCard";
import PromotionBanner from "@/components/PromotionBanner";
import { useAuthStore } from "@/store/useAuthStore";
import { useGameStore } from "@/store/useGameStore";
import { Category, Game } from "@/types/Games";
import SearchIcon from "@mui/icons-material/Search";
import { Button, InputAdornment, TextField } from "@mui/material";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";

type Props = {
  games: Game[];
  categories: Category[];
};

export default function HomeClient({ games, categories }: Props) {
  const router = useRouter();
  const isLoggedIn = useAuthStore((s) => s.isLoggedIn);
  const selectGame = useGameStore((s) => s.selectGame);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<number>(0);

  const filteredGames = games.filter((game) => {
    const matchesCategory =
      selectedCategory === 0 || game.categoryIds.includes(selectedCategory);

    const matchesSearch = game.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const handlePlayGame = (gameId: string, gameName: string) => {
    if (!isLoggedIn) {
      toast.error("You must be logged in to play this game.", {
        duration: 5000,
        position: "bottom-right",
      });
      return;
    }

    selectGame(gameId, gameName);
    router.push(`/games/${gameId}`);
  };

  return (
    <div className="w-full max-w-6xl">
      <PromotionBanner />

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        {/* Categories */}
        <div className="flex flex-wrap gap-2 overflow-x-auto pb-2">
          {categories.map((cat) => (
            <Button
              key={cat.id}
              variant={selectedCategory === cat.id ? "contained" : "outlined"}
              color="primary"
              onClick={() => setSelectedCategory(cat.id)}
              className="px-4 py-2 text-sm"
            >
              {cat.name}
            </Button>
          ))}
        </div>

        {/* Search */}
        <div className="flex-shrink-0 w-full md:w-64">
          <TextField
            placeholder="Search Games"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            fullWidth
            size="small"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
          />
        </div>
      </div>

      <div className="w-full grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {filteredGames.map((game) => (
          <GameCard key={game.id} game={game} onPlay={handlePlayGame} />
        ))}
      </div>
    </div>
  );
}
