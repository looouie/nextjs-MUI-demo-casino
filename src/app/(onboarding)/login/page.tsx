"use client";

import { useAuthStore } from "@/store/useAuthStore";
import { Alert, Box, Button, TextField, Typography } from "@mui/material";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const login = useAuthStore((s) => s.login);
  const isLoggedIn = useAuthStore((s) => s.isLoggedIn);

  useEffect(() => {
    if (isLoggedIn) router.push("/");
  }, [isLoggedIn, router]);

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    setLoading(true);

    const res = await fetch(`/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: username.trim(),
        password,
      }),
    });

    setLoading(false);
    console.log(res);
    if (!res.ok) {
      setError("Invalid username or password.");
      return;
    }

    const data = await res.json();

    login(data.player);
    router.push("/");
  };

  return (
    <div className="w-full max-w-6xl">
      <div className="flex flex-col items-center justify-center gap-5 bg-form-background py-24 px-5 sm:px-20 rounded-xl">
        <Typography variant="h4" fontWeight="bold" color="text.primary" mb={2}>
          Login
        </Typography>

        <Box
          component="form"
          onSubmit={handleLogin}
          sx={{
            width: 288, // same as w-72
            display: "flex",
            flexDirection: "column",
            gap: 2,
          }}
        >
          <TextField
            label="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            autoFocus
          />

          <TextField
            type="password"
            label="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <Button
            type="submit"
            variant="contained"
            color="primary"
            fullWidth
            size="large"
            disabled={loading}
          >
            Login
          </Button>

          {error && <Alert severity="error">{error}</Alert>}
        </Box>
      </div>
    </div>
  );
}
