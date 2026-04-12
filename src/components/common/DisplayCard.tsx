"use client";
import { Box, Typography, Button, Card } from "@mui/material";
import Link from "next/link";
import { DisplayCardProps } from "./DislayCard.types";

const DisplayCard = (props: DisplayCardProps) => {
  const {
    id,
    title,
    imageUrl,
    linkUrl,
    price,
    discountPrice,
    discountPercent,
    deliveryTime,
  } = props;

  return (
    <Card
      key={id}
      component={Link}
      href={linkUrl || "#"}
      sx={{
        textDecoration: "none",
        color: "inherit",
        width: { md: "23%" },
        "@media (max-width:600px)": {
          width: "calc(50% - 4px)",
        },
        borderRadius: 2,
        border: "1px solid #e0e0e0",
        p: 1,
        display: "flex",
        flexDirection: "column",
        cursor: "pointer",
      }}
    >
      {/* IMAGE */}
      <Box
        sx={{
          width: "100%",
          height: 220,
          borderRadius: 2,
          overflow: "hidden",
          mb: 2,
        }}
      >
        <img
          src={imageUrl}
          alt={title}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </Box>

      <Typography fontWeight={600}>{title}</Typography>

      <Typography sx={{ color: "#ffa000", my: 0.5 }}>★★★★★</Typography>

      {/* PRICE ROW */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        {discountPercent > 0 && (
          <Typography
            variant="body2"
            sx={{ textDecoration: "line-through", color: "#888" }}
          >
            ₹{price}
          </Typography>
        )}

        <Typography fontWeight={700}>₹{discountPrice}</Typography>

        {/* 🔥 % OFF BADGE */}
        {discountPercent > 0 && (
          <Typography
            variant="caption"
            sx={{
              ml: 0.5,
              px: 0.8,
              py: 0.2,
              bgcolor: "#e6f4ea",
              color: "#0b7a3b",
              fontWeight: 700,
              borderRadius: "4px",
              fontSize: "11px",
            }}
          >
            {discountPercent}% OFF
          </Typography>
        )}
      </Box>

      <Button
        fullWidth
        sx={{
          mt: 1.5,
          bgcolor: "#d81774ff",
          color: "#fff",
          "&:hover": { bgcolor: "#d81774ff" },
        }}
        onClick={(e) => e.stopPropagation()}
      >
        BUY NOW
      </Button>

      <Typography
        variant="caption"
        textAlign="center"
        sx={{ color: "#b00000", fontWeight: 600, mt: 0.5 }}
      >
        {deliveryTime}
      </Typography>
    </Card>
  );
};

export default DisplayCard;
