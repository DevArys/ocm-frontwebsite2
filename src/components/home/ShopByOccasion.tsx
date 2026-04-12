/* eslint-disable @next/next/no-img-element */
// "use client";

import { Box, Typography, Container } from "@mui/material";
import OccasionCard from "../common/OccasionCard";
// import { useEffect, useState } from "react";
import { categoryService } from "@/services/server/category.service";
import { Category } from "@/types/category.types";

const PLACEHOLDER_IMAGE = "/images/cakep.webp";

const ShopByOccasion = async () => {
  // const [categories, setCategories] = useState<Category[] | null>(null);
  const categories: Category[] = (await categoryService.getAll()) || [];
  // useEffect(() => {
  //   categoryService.getAll().then(setCategories);
  // }, []);

  if (categories === null) {
    return <p className="p-4">Loading occasions...</p>;
  }

  const occasions = categories.filter((c) => c.isActive === true);

  return (
    <Container
      maxWidth="xl"
      sx={{
        mt: 8,
        mb: 8,
        px: { xs: 1, sm: 2, md: 3 },
      }}
    >
      {/* ✅ CENTER HEADER (NO CHANGE) */}
      <Box sx={{ textAlign: "center", mb: 6 }}>
        <Typography variant="h4" fontWeight={700} mb={1}>
          Shop By Occasions & Relations
        </Typography>

        <Typography color="text.secondary">Surprise Your Loved Ones</Typography>
      </Box>

      {/* ✅ GRID (NO CHANGE) */}
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: { xs: "2px", md: "12px" },
          justifyContent: "space-between",
          alignItems: "flex-start",
        }}
      >
        {occasions.slice(0, 4).map((item) => (
          <OccasionCard
            key={item.id}
            id={item.id}
            title={item.title}
            imageUrl={
              item.imageUrl
                ? `https://imindsbucket.s3.ap-south-1.amazonaws.com/${item.imageUrl}`
                : PLACEHOLDER_IMAGE
            }
            linkUrl={`/category/${item.customUrl}`}
            discountPercent={0}
          />
        ))}
      </Box>
    </Container>
  );
};

export default ShopByOccasion;
