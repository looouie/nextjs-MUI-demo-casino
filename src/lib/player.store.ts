import { Player } from "@/types/Player";
import fs from "fs";
import path from "path";

const playersFile = path.join(process.cwd(), "mock", "mock-player.json");

function ensureFile() {
  if (!fs.existsSync(playersFile)) {
    fs.writeFileSync(playersFile, JSON.stringify([], null, 2));
  }
}

export function readPlayers(): Player[] {
  ensureFile();
  return JSON.parse(fs.readFileSync(playersFile, "utf-8"));
}

export function writePlayers(players: Player[]) {
  fs.writeFileSync(playersFile, JSON.stringify(players, null, 2));
}
