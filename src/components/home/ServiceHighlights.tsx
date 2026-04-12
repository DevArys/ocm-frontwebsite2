/* eslint-disable @next/next/no-img-element */
"use client";

import {
  Box,
  Typography,
  Container,
} from "@mui/material";

const features = [
  {
    id: 1,
    title: "100% Secure Payment",
    desc: "All Major credit and debit card accepted",
    icon: "/icons/secure-payment.png",
    bgColor: "#e8e4d1",
  },
  {
    id: 2,
    title: "Free Shipping",
    desc: "Free shipping on all order",
    icon: "/icons/free-shipping.png",
    bgColor: "#fde6e3",
  },
  {
    id: 3,
    title: "Money Back Guarantee",
    desc: "100% Money Back Guarantee",
    icon: "/icons/money-back.png",
    bgColor: "#e9e6df",
  },
];

export default function FeatureBanner() {
  return (
    <Container
      maxWidth="xl"
      sx={{ mt: 6, mb: 6, px: { xs: 1, sm: 2, md: 3 } }}
    >
      <Box
        sx={{
          display: "flex",
          gap: 2,
          overflowX: { xs: "auto", md: "unset" }, // ✅ mobile scroll
          flexWrap: { xs: "nowrap", md: "nowrap" },
          scrollSnapType: { xs: "x mandatory", md: "none" },
        }}
      >
        {features.map((item) => (
          <Box
            key={item.id}
            sx={{
              minWidth: { xs: "85%", md: "33.33%" }, // ✅ mobile full card
              scrollSnapAlign: "center",
              backgroundColor: item.bgColor,
              borderRadius: 3,
              p: 3,
              display: "flex",
              alignItems: "center",
              gap: 2.5,
            }}
          >
            {/* ICON */}
            <Box sx={{ minWidth: 72 }}>
              <img
                src={item.icon}
                alt={item.title}
                style={{ width: 64, height: 64 }}
              />
            </Box>

            {/* TEXT */}
            <Box>
              <Typography fontWeight={700} fontSize={18} mb={0.5}>
                {item.title}
              </Typography>

              <Typography color="text.secondary" fontSize={14}>
                {item.desc}
              </Typography>
            </Box>
          </Box>
        ))}
      </Box>
    </Container>
  );
}
