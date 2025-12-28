import { NextResponse } from "next/server";

export async function POST() {
  const res = NextResponse.json({ status: "success" });

  res.cookies.set({
    name: "auth",
    value: "",
    maxAge: 0,
    path: "/",
  });

  return res;
}
