"use client";
import { Box, Typography, Button } from "@mui/material";

const HeroSlider = () => {
  return (
    <Box
      sx={{
        position: "relative",
        borderRadius: 3,
        overflow: "hidden",
        height: { xs: 180, sm: 250, md: 320 },
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        p: { xs: 3, sm: 4 },
        backgroundImage: 'url("/images/baker.jpg")',
        backgroundSize: "cover",
        backgroundPosition: "center",
        color: "#fff",
      }}
    >
      {/* Overlay for readability */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          bgcolor: "rgba(0,0,0,0.45)",
        }}
      />

      {/* Content */}
      <Box sx={{ position: "relative", zIndex: 1 }}>
        <Typography
          variant="h5"
          fontWeight={700}
          sx={{
            color: "#fff",
            fontSize: { xs: "1.2rem", sm: "1.8rem", md: "2rem" },
          }}
        >
          Fresh Cakes & Bakery at Your Doorstep 🎂
        </Typography>

        <Typography
          variant="body1"
          sx={{
            mt: 1,
            color: "#f5f5f5",
            fontSize: { xs: "0.85rem", sm: "1rem" },
          }}
        >
          Order now & get super saver discounts on your first purchase!
        </Typography>

        <Button
          variant="contained"
          sx={{
            mt: 2,
            bgcolor: "#ff4081",
            borderRadius: 2,
            px: 3,
            py: 1,
            textTransform: "none",
            fontWeight: 600,
            "&:hover": { bgcolor: "#f50057" },
          }}
        >
          Shop Now
        </Button>
      </Box>
    </Box>
  );
};

export default HeroSlider;
