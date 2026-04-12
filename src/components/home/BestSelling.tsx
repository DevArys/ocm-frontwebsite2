/* eslint-disable @next/next/no-img-element */

import { Box, Typography, Button, Container } from "@mui/material";
import DisplayCard from "../common/DisplayCard";
import { productService } from "@/services/server/product.service";
import { ProductType } from "@/types/product.types";

const PLACEHOLDER_IMAGE = "/images/cakep.webp";

const BestSelling = async () => {
  const products: ProductType[] = await productService.getAll();

  if (!products?.length) {
    return <p className="p-4">No products found</p>;
  }

  const bestSelling = products.slice(0, 4);

  return (
    <Container
      maxWidth="xl"
      sx={{
        mt: 6,
        mb: 6,
        px: { xs: 1, sm: 2, md: 3 },
      }}
    >
      {/* HEADER */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
        }}
      >
        <Typography variant="h5" fontWeight={700}>
          Best Selling Cakes
        </Typography>

        <Button
          href="/products"
          sx={{
            bgcolor: "#d81774",
            color: "#fff",
            px: 3,
            borderRadius: 2,
            "&:hover": { bgcolor: "#d81774" },
          }}
        >
          VIEW ALL
        </Button>
      </Box>

      {/* PRODUCT LIST */}
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: { xs: "8px", md: "12px" },
          justifyContent: "space-between",
          alignItems: "flex-start",
        }}
      >
        {bestSelling.map((p) => {
          const discountPercent = p.discount ?? 0;

          const originalPrice =
            discountPercent > 0
              ? Math.round(
                  (p.discountPrice ?? 0 * 100) / (100 - discountPercent),
                )
              : p.mrp;

          const imageUrl =
            p.images && p.images.length > 0
              ? `https://imindsbucket.s3.ap-south-1.amazonaws.com/${p.images[0]}`
              : PLACEHOLDER_IMAGE;

          return (
            <DisplayCard
              key={p.id}
              id={p.id}
              title={p.name}
              imageUrl={imageUrl}
              description={p.description}
              linkUrl={`/products/${p.customUrl ?? p.id}`}
              price={originalPrice}
              discountPrice={p.discountPrice}
              discountPercent={discountPercent}
              rating={p.averageRating ?? 0}
              category={p.categoryId?.map((c) => c.title).join(", ")}
              deliveryTime="Earliest Delivery: 2–3 Hrs"
            />
          );
        })}
      </Box>
    </Container>
  );
};

export default BestSelling;
