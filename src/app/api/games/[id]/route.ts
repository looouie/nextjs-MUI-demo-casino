import { readGames } from "@/lib/games.store";
import { NextResponse } from "next/server";

export async function GET(
  _req: Request,
  { params }: { params: { id: string } },
) {
  const { games } = readGames();
  const game = games.find((g) => g.id === params.id);

  if (!game) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json(game);
}
