/* eslint-disable @next/next/no-img-element */
"use client";

import {
  Box,
  Typography,
  Container,
} from "@mui/material";

export default function OfferBanner() {
  return (
    <Container
      maxWidth="xl"
      sx={{ my: 6, px: { xs: 1, sm: 2, md: 3 } }}
    >
      {/* MAIN BANNER */}
      <Box
        sx={{
          backgroundColor: "#e3569fff",
          borderRadius: "80px",
          px: { xs: 3, md: 6 },
          py: { xs: 3, md: 4 },
          display: "flex",
          flexDirection: "column", // 🔥 important
          gap: 2,
        }}
      >
        {/* TOP CONTENT */}
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            alignItems: "center",
            justifyContent: "space-between",
            gap: { xs: 2, md: 4 },
          }}
        >
          {/* BRAND */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <Typography
              fontWeight={900}
              fontSize={{ xs: 26, md: 34 }}
              color="#ffffffff"
              letterSpacing={1}
            >
              ONLINECAKEMART
            </Typography>

            <Box
              sx={{
                width: 4,
                height: 40,
                bgcolor: "#f8f8f8ff",
                display: { xs: "none", md: "block" },
              }}
            />
          </Box>

          {/* OFFER */}
          <Box textAlign={{ xs: "center", md: "left" }}>
            <Typography fontWeight={700} fontSize={{ xs: 20, md: 28 }}>
              FLAT{" "}
              <Box component="span" color="#ffffffff">
                10% OFF
              </Box>
            </Typography>

            <Typography fontSize={14} color="text.secondary">
  On minimum purchase of ₹1000{" "}
  <Box component="span" fontSize={12}>
    *T&C Apply
  </Box>
</Typography>
          </Box>

          {/* COUPON */}
          <Box
            sx={{
              border: "2px dashed #ffffffff",
              borderRadius: "40px",
              px: 3,
              py: 1.2,
              textAlign: "center",
            }}
          >
            <Typography fontSize={12} color="text.secondary">
              Use Code
            </Typography>
            <Typography
              fontWeight={800}
              fontSize={18}
              color="#ffffffff"
              letterSpacing={1}
            >
              CAKE10
            </Typography>
          </Box>
        </Box>

        {/* ✅ T&C INSIDE BANNER */}
      
      </Box>
    </Container>
  );
}
