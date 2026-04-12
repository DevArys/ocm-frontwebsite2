"use client";

import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: { main: "#f57c00" },
    secondary: { main: "#ffb74d" },
  },
  typography: {
    fontFamily: "Poppins, sans-serif",
  },
});

export default theme;
