"use client";

import { Game } from "@/types/Games";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
} from "@mui/material";
import Image from "next/image";
import { useState } from "react";

type GameCardProps = {
  game: Game;
  onPlay: (gameId: string, gameName: string) => void;
};

export default function GameCard({ game, onPlay }: GameCardProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="p-4 bg-white rounded-xl shadow hover:shadow-md transition flex flex-col">
        <div className="relative w-full h-40 mb-4 bg-zinc-50 rounded-lg">
          <Image
            src={`/${game.icon}`}
            alt={game.name}
            fill
            className="object-contain p-2"
          />
        </div>

        <h3 className="text-lg font-semibold text-gray-800">{game.name}</h3>

        <p className="text-sm text-gray-600 flex-grow line-clamp-3">
          {game.description}
        </p>

        <div className="mt-4 flex justify-between items-center">
          <button
            onClick={() => setOpen(true)}
            className="text-blue-600 text-sm hover:underline"
          >
            Read more
          </button>

          <Button
            variant="contained"
            color="success"
            endIcon={<ArrowForwardIcon />}
            onClick={() => onPlay(game.id, game.name)}
          >
            Play
          </Button>
        </div>
      </div>

      {/* Details Dialog */}
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>{game.name}</DialogTitle>

        <DialogContent>
          <div className="relative w-full h-48 mb-4 bg-zinc-50 rounded-lg">
            <Image
              src={`/${game.icon}`}
              alt={game.name}
              fill
              className="object-contain p-2"
            />
          </div>

          <div className="text-gray-700 leading-relaxed">
            {game.description}
          </div>
        </DialogContent>

        <DialogActions>
          <Button
            variant="contained"
            color="success"
            endIcon={<ArrowForwardIcon />}
            onClick={() => onPlay(game.id, game.name)}
          >
            Play
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
