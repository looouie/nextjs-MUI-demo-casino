"use client";

import { useAuthStore } from "@/store/useAuthStore";
import {
  Avatar,
  Box,
  Button,
  Grid,
  TextField,
  Typography,
} from "@mui/material";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

const avatars = ["01.png", "02.png"];

export default function RegisterPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [selectedAvatar, setSelectedAvatar] = useState(avatars[0]);

  const login = useAuthStore((s) => s.login);
  const isLoggedIn = useAuthStore((s) => s.isLoggedIn);

  useEffect(() => {
    if (isLoggedIn) router.push("/");
  }, [isLoggedIn, router]);

  const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!username || !password || !selectedAvatar) {
      toast.error("All fields are required");
      return;
    }

    const newPlayer = {
      username: username.trim(),
      password,
      avatar: `images/avatar/${selectedAvatar}`,
    };

    const res = await fetch(`/api/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newPlayer),
    });

    if (res.ok) {
      const data = await res.json();
      login(data.player);
      router.push("/");
    } else {
      const err = await res.json();
      toast.error(`Failed to register player: ${JSON.stringify(err.error)}`, {
        duration: 5000,
        position: "bottom-right",
      });
    }
  };

  return (
    <div className="w-full bg-background max-w-6xl">
      <div className="flex flex-col items-center justify-center gap-5 bg-form-background py-24 px-5 sm:px-20 rounded-xl">
        <Typography variant="h4" fontWeight="bold" color="text.primary" mb={2}>
          Register
        </Typography>

        <Box
          component="form"
          onSubmit={handleRegister}
          sx={{
            width: 288, // w-72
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
          />

          <TextField
            type="password"
            label="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {/* Avatar selection */}
          <Box>
            <Typography variant="subtitle1" mb={1}>
              Choose Avatar
            </Typography>

            <Grid container spacing={2}>
              {avatars.map((avatar) => (
                <Grid xs={4} key={avatar}>
                  <Avatar
                    src={`/images/avatar/${avatar}`}
                    alt="Avatar"
                    sx={{
                      width: 56,
                      height: 56,
                      cursor: "pointer",
                      border:
                        selectedAvatar === avatar
                          ? "1px solid"
                          : "2px solid transparent",
                      borderColor:
                        selectedAvatar === avatar
                          ? "success.main"
                          : "transparent",
                    }}
                    onClick={() => setSelectedAvatar(avatar)}
                  />
                </Grid>
              ))}
            </Grid>
          </Box>

          <Button
            type="submit"
            variant="contained"
            color="secondary"
            fullWidth
            size="large"
          >
            Register
          </Button>
        </Box>
      </div>
    </div>
  );
}
