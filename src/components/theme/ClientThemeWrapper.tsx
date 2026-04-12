// "use client";

// import { ThemeProvider } from "@mui/material/styles";
// import theme from "./theme";

// const ClientThemeWrapper = ({ children }: { children: React.ReactNode }) => {
//   return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
// };

// export default ClientThemeWrapper;

"use client";

import { ThemeProvider, createTheme, CssBaseline } from "@mui/material";
import { ReactNode } from "react";
import theme from "./theme";

const ClientThemeWrapper = ({ children }: { children: ReactNode }) => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
};

export default ClientThemeWrapper;
