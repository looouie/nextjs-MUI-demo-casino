export const runtime = "nodejs";

import { readGames } from "@/lib/games.store";
import { NextResponse } from "next/server";

export async function GET() {
  const { games, categories } = readGames();

  return NextResponse.json({
    games,
    categories,
  });
}
