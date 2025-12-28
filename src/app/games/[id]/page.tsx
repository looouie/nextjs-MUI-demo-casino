import GameFrame from "@/components/GameFrame";
import { Game } from "@/types/Games";
import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";

async function getGame(id: string): Promise<Game | null> {
  const res = await fetch(`http://localhost:3000/api/games/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) return null;
  return res.json();
}

export default async function GamePage({ params }: { params: { id: string } }) {
  // Server-side auth check
  const authCookie = (await cookies()).get("auth");
  const isLoggedIn = !!authCookie?.value;

  if (!isLoggedIn) {
    redirect("/login");
  }

  const game = await getGame(params.id);

  if (!game) {
    notFound();
  }

  return (
    <div className="w-full max-w-6xl py-6">
      <h1 className="text-xl font-bold mb-4">{game.name}</h1>
      <GameFrame game={game} />
    </div>
  );
}
