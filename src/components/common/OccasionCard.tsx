"use client";

import { Box, Typography, Card } from "@mui/material";
import Link from "next/link";
import { DisplayCardProps } from "./DislayCard.types";

function OccasionCard(props: DisplayCardProps) {
  const { title, imageUrl, linkUrl } = props; // ✅ only what we need

  return (
    <Card
      component={Link}
      href={linkUrl || "#"}
      sx={{
        textDecoration: "none",
        color: "inherit",
        boxShadow: "none",
        background: "transparent",

        /* width control same system */
        width: { xs: "48%", md: "22%" },

        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        cursor: "pointer",
      }}
    >
      {/* IMAGE */}
      <Box
        sx={{
          width: 180,
          height: 180,
          borderRadius: "50%",
          overflow: "hidden",
          mb: 2,
          boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
        }}
      >
        <img
          src={imageUrl}
          alt={title}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
          }}
        />
      </Box>

      {/* TITLE */}
      <Typography
        fontWeight={600}
        fontSize={18}
        textAlign="center"
        textTransform="capitalize"
      >
        {title}
      </Typography>
    </Card>
  );
}

export default OccasionCard;
