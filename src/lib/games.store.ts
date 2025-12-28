import { Category, Game } from "@/types/Games";
import fs from "fs";
import path from "path";

const gamesFile = path.join(process.cwd(), "mock", "mock-game.json");

interface GamesDB {
  games: Game[];
  categories: Category[];
}

function ensureFile() {
  if (!fs.existsSync(gamesFile)) {
    fs.writeFileSync(
      gamesFile,
      JSON.stringify({ games: [], categories: [] }, null, 2),
    );
  }
}

export function readGames(): GamesDB {
  ensureFile();
  return JSON.parse(fs.readFileSync(gamesFile, "utf-8"));
}
