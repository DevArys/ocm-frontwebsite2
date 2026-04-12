/* eslint-disable @next/next/no-img-element */
"use client";

import { Box, Typography, Container } from "@mui/material";
import { useState } from "react";

const features = [
  {
    id: 1,
    title: "100% Eggless Cakes",
    desc: "Purely eggless, perfectly delicious Crafted for every celebration.",
    icon: "/icons/eggless.png",
  },
  {
    id: 2,
    title: "1000+ Happy Customers",
    desc: "Trusted by over a lakh happy customers who celebrate with us",
    icon: "/icons/customers.png",
  },
  {
    id: 3,
    title: "Midnight Delivery",
    desc: "Surprise your loved ones at midnight with a fresh cake delivery.",
    icon: "/icons/midnight.png",
  },
  {
    id: 4,
    title: "100% Secure Payment",
    desc: "Shop with confidence payments are safe and encrypted.",
    icon: "/icons/secure.png",
  },
];

export default function WhyChooseUs() {
  const [active, setActive] = useState(0);

  return (
    <Container maxWidth="xl" sx={{ my: 6 }}>
      {/* DESKTOP GRID */}
      <Box
        sx={{
          display: { xs: "none", md: "flex" },
          justifyContent: "space-between",
        }}
      >
        {features.map((item, index) => (
          <Box
            key={item.id}
            sx={{
              width: "25%",
              textAlign: "center",
              px: 3,
              position: "relative",
            }}
          >
            <img src={item.icon} alt={item.title} width={60} />

            <Typography fontWeight={700} fontSize={18} mt={2}>
              {item.title}
            </Typography>

            <Typography color="text.secondary" mt={1}>
              {item.desc}
            </Typography>

            {index !== features.length - 1 && (
              <Box
                sx={{
                  position: "absolute",
                  right: 0,
                  top: "20%",
                  height: "60%",
                  width: "1px",
                  bgcolor: "#e0e0e0",
                }}
              />
            )}
          </Box>
        ))}
      </Box>

      {/* MOBILE SLIDER */}
      <Box
        sx={{
          display: { xs: "flex", md: "none" },
          overflowX: "auto",
          scrollSnapType: "x mandatory",
          gap: 2,
          pb: 2,
        }}
        onScroll={(e) => {
          const index = Math.round(
            e.currentTarget.scrollLeft / e.currentTarget.offsetWidth
          );
          setActive(index);
        }}
      >
        {features.map((item) => (
          <Box
            key={item.id}
            sx={{
              minWidth: "100%",
              textAlign: "center",
              scrollSnapAlign: "center",
              px: 2,
            }}
          >
            <img src={item.icon} alt={item.title} width={60} />

            <Typography fontWeight={700} fontSize={18} mt={2}>
              {item.title}
            </Typography>

            <Typography color="text.secondary" mt={1}>
              {item.desc}
            </Typography>
          </Box>
        ))}
      </Box>

      {/* DOT INDICATOR */}
      <Box
        sx={{
          display: { xs: "flex", md: "none" },
          justifyContent: "center",
          gap: 1,
          mt: 2,
        }}
      >
        {features.map((_, i) => (
          <Box
            key={i}
            sx={{
              width: i === active ? 24 : 8,
              height: 8,
              borderRadius: 10,
              bgcolor: i === active ? "#e91e63" : "#ccc",
              transition: "0.3s",
            }}
          />
        ))}
      </Box>
    </Container>
  );
}
