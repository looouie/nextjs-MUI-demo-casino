"use client";

import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#8b5cf6",
    },
    secondary: {
      main: "#22c55e",
    },
    background: {
      default: "#0b0b0f",
      paper: "#111827",
    },
  },
  typography: {
    fontFamily: "Inter, system-ui, sans-serif",
  },
  shape: {
    borderRadius: 12,
  },
});

export default theme;
