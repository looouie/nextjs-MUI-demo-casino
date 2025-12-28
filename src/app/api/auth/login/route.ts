import { readPlayers } from "@/lib/player.store";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { username, password } = await req.json();

  const players = readPlayers();
  const player = players.find((p) => p.username === username);

  if (!player || player.password !== password) {
    return NextResponse.json(
      { status: "fail", error: "Invalid credentials" },
      { status: 400 },
    );
  }

  const { password: _, ...safePlayer } = player;

  const res = NextResponse.json({
    status: "success",
    player: safePlayer,
  });

  // SET AUTH COOKIE
  res.cookies.set({
    name: "auth",
    value: player.id.toString(),
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
  });

  return res;
}
