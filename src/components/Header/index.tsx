"use client";

import { useAuthStore } from "@/store/useAuthStore";
import PaymentIcon from "@mui/icons-material/Payment";
import { Button, IconButton } from "@mui/material";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();

  const isLoginPath = pathname === "/login";
  const isPaymentPath = pathname === "/payment";

  const player = useAuthStore((s) => s.player);
  const isLoggedIn = useAuthStore((s) => s.isLoggedIn);
  const logout = useAuthStore((s) => s.logout);

  const handleLogout = async () => {
    if (!player) return;
    await fetch(`/api/auth/logout`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: player.username.toLowerCase() }),
    });
    logout();
    router.push("/login");
  };

  return (
    <header
      className="sticky top-0 z-50 bg-header backdrop-blur-xl
     shadow-md p-4"
    >
      <div className="mx-auto flex flex-col items-center max-w-6xl">
        {/* Top row: Logo + login/logout */}
        <div className="w-full flex items-center justify-between">
          <div className="flex-1" />
          <div className="flex justify-center flex-1">
            <Link href="/">
              <Image
                src="/images/logos/logo.png"
                alt="Logo"
                width={200}
                height={100}
                className="object-contain"
              />
            </Link>
          </div>
          <div className="flex justify-end flex-1">
            {isLoggedIn ? (
              <Button variant="contained" color="error" onClick={handleLogout}>
                Logout
              </Button>
            ) : (
              <>
                {isLoginPath ? (
                  <Button
                    variant="contained"
                    onClick={() => router.push("/register")}
                    color="secondary"
                  >
                    Register
                  </Button>
                ) : (
                  <Button
                    variant="contained"
                    onClick={() => router.push("/login")}
                  >
                    Login
                  </Button>
                )}
              </>
            )}
          </div>
        </div>

        {/* Bottom row: Avatar + event */}
        {isLoggedIn && player && (
          <div className="flex w-full justify-between items-end my-1">
            <div className="bg-neutral-500/50 rounded-xl py-1 flex items-center gap-4">
              <Image
                src={`/${player.avatar}`}
                alt={player.username}
                width={50}
                height={50}
                className="rounded-l-xl"
              />
              <div className="pr-4">
                <p className="font-semibold">{player.username}</p>
                <p className="text-sm">{player.event}</p>
              </div>
            </div>
            <Link
              href="/payment"
              className={`hover:text-lime-500 transition-colors ${isPaymentPath && "text-lime-500"}`}
            >
              <IconButton
                color={isPaymentPath ? "success" : "default"}
                sx={{
                  transition: "color 0.2s",
                }}
              >
                <PaymentIcon fontSize="large" />
              </IconButton>
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
