"use client";

import { Game } from "@/types/Games";

type Props = {
  game: Game;
};

export default function GameFrame({ game }: Props) {
  return (
    <iframe
      src={game.src}
      id="game"
      frameBorder={0}
      scrolling="no"
      style={{
        width: "100%",
        height: "100%",
        aspectRatio: "1336 / 768",
        maxWidth: "1336px",
      }}
    />
  );
}
