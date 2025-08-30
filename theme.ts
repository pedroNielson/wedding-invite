"use client";

import { createTheme } from "@mui/material/styles";

export const weddingTheme = createTheme({
  palette: {
    primary: {
      main: "#f8bbd0", // Rosa suave
      light: "#fce4ec",
      dark: "#f48fb1",
      contrastText: "#5d4037",
    },
    secondary: {
      main: "#a5d6a7", // Verde suave
      light: "#e8f5e9",
      dark: "#81c784",
      contrastText: "#5d4037",
    },
    background: {
      default: "#fffafb",
      paper: "#ffffff",
    },
    text: {
      primary: "#5d4037",
      secondary: "#795548",
    },
  },
  typography: {
    fontFamily: '"Playfair Display", "Cormorant Garamond", "Georgia", serif',
    h1: {
      fontSize: "3.5rem",
      fontWeight: 700,
      color: "#795548",
      fontFamily: '"Great Vibes", cursive',
      "@media (max-width:600px)": {
        fontSize: "2.5rem",
      },
    },
    h2: {
      fontSize: "2.5rem",
      fontWeight: 600,
      color: "#5d4037",
      marginBottom: "2rem",
      fontFamily: '"Cormorant Garamond", serif',
      "@media (max-width:600px)": {
        fontSize: "2rem",
      },
    },
    h3: {
      fontSize: "2rem",
      fontWeight: 500,
      color: "#5d4037",
      fontFamily: '"Cormorant Garamond", serif',
    },
    body1: {
      fontSize: "1.1rem",
      lineHeight: 1.6,
      color: "#5d4037",
      fontFamily: '"Cormorant Garamond", serif',
    },
    body2: {
      fontSize: "1rem",
      lineHeight: 1.5,
      color: "#795548",
      fontFamily: '"Cormorant Garamond", serif',
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          fontWeight: 600,
          fontSize: "1.1rem",
          padding: "12px 24px",
          fontFamily: '"Cormorant Garamond", serif',
        },
        contained: {
          background: "linear-gradient(45deg, #f8bbd0 30%, #fce4ec 90%)",
          "&:hover": {
            background: "linear-gradient(45deg, #f48fb1 30%, #f8bbd0 90%)",
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: "rgba(255, 255, 255, 0.95)",
          backdropFilter: "blur(10px)",
          boxShadow: "0 2px 20px rgba(0,0,0,0.1)",
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
          border: "1px solid rgba(248, 187, 208, 0.3)",
        },
      },
    },
  },
});

// Tipagem para o tema
declare module "@mui/material/styles" {
  interface Theme {
    status: {
      danger: string;
    };
  }
  interface ThemeOptions {
    status?: {
      danger?: string;
    };
  }
}
