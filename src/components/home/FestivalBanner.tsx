"use client";

import { Box, Button, Typography } from "@mui/material";

const FestivalBanner = () => {
  return (
    <Box
      sx={{
        width: "100%",
        mt: 2,
        mb: 4,
      }}
    >
      {/* DESKTOP BANNER */}
      <Box
        sx={{
          display: { xs: "none", md: "block" },
          width: "100%",
          height: 420,
          borderRadius: 4,
          overflow: "hidden",
          backgroundImage: "url('/images/christmas-banner-desktop.webp')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          position: "relative",
        }}
      >
        {/* Overlay content (already designed image → text optional) */}
        <Box
          sx={{
            position: "absolute",
            right: "6%",
            top: "50%",
            transform: "translateY(-50%)",
            color: "#fff",
            maxWidth: 420,
          }}
        ></Box>
      </Box>

      {/* MOBILE BANNER */}
      <Box
        sx={{
          display: { xs: "block", md: "none" },
          width: "100%",
          height: 700,
          borderRadius: 4,
          overflow: "hidden",
          backgroundImage:
            "url('/images/christmas-section-banner-mobile.webp')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          position: "relative",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            bottom: 24,
            width: "100%",
            display: "flex",
            justifyContent: "center",
          }}
        ></Box>
      </Box>
    </Box>
  );
};

export default FestivalBanner;
