import { readPlayers, writePlayers } from "@/lib/player.store";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { username, avatar, password } = await req.json();
  const players = readPlayers();

  if (!username || !avatar || !password) {
    return NextResponse.json(
      { status: "fail", error: "All fields required" },
      { status: 400 },
    );
  }

  if (players.some((p) => p.username === username)) {
    return NextResponse.json(
      { status: "fail", error: "Username already exists" },
      { status: 400 },
    );
  }

  const newPlayer = {
    id: players.length ? Math.max(...players.map((p) => p.id)) + 1 : 1,
    username,
    avatar,
    event: "",
    password,
  };

  players.push(newPlayer);
  writePlayers(players);

  const { password: _, ...safePlayer } = newPlayer;

  return NextResponse.json(
    { status: "success", player: safePlayer },
    { status: 201 },
  );
}
