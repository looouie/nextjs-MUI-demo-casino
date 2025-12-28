import HomeClient from "@/app/home.client";

async function getGames() {
  const res = await fetch("http://localhost:3000/api/games", {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch games");
  }

  return res.json();
}

export default async function HomePage() {
  const { games, categories } = await getGames();

  return <HomeClient games={games} categories={categories} />;
}
