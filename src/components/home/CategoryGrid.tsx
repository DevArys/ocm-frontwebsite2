// "use client";
import Link from "next/link";
import { Box, Typography, Container, IconButton } from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { Category } from "@/types/category.types";
// import { useRef } from "react";
import { categoryService } from "@/services/server/category.service";
const PLACEHOLDER_IMAGE = "/images/cakep.webp";

const CategoryGrid = async () => {
  // const { categories } = props;

  const categories = await categoryService.getAll();
  // const scrollRef = useRef<HTMLDivElement>(null);

  // const scroll = (dir: "left" | "right") => {
  //   if (!scrollRef.current) return;
  //   scrollRef.current.scrollBy({
  //     left: dir === "left" ? -300 : 300,
  //     behavior: "smooth",
  //   });
  // };

  // ✅ DERIVED STATE (no effect, no warning)
  if (categories === null) {
    return <p className="p-4">Loading categories...</p>;
  }

  if (!categories.length) {
    return <p className="p-4">No categories found</p>;
  }

  return (
    <Container maxWidth="xl" sx={{ mt: 6, mb: 6 }}>
      {/* TITLE */}
      <Typography variant="h5" fontWeight={700} textAlign="center" mb={4}>
        Shop By Categories
      </Typography>

      {/* SLIDER */}
      <Box
        // ref={scrollRef}
        sx={{
          display: "flex",
          gap: 3,
          overflowX: "auto",
          scrollBehavior: "smooth",
          "&::-webkit-scrollbar": { display: "none" },
        }}
      >
        {categories.map((c, i) => (
          <Link
            key={i}
            href={`/category/${c.customUrl}`}
            style={{ textDecoration: "none" }}
          >
            <Box
              sx={{
                minWidth: { xs: 160, sm: 180, md: 200 },
                textAlign: "center",
                flexShrink: 0,
                cursor: "pointer",
              }}
            >
              {/* IMAGE */}
              <Box
                sx={{
                  width: "100%",
                  height: 200,
                  borderRadius: 4,
                  overflow: "hidden",
                  mb: 1.5,
                  boxShadow: "0 6px 16px rgba(0,0,0,0.12)",
                }}
              >
                <img
                  src={
                    c.imageUrl
                      ? `https://imindsbucket.s3.ap-south-1.amazonaws.com/${c.imageUrl}`
                      : PLACEHOLDER_IMAGE
                  }
                  alt={PLACEHOLDER_IMAGE}
                  // onError={(e) => {
                  //   (e.currentTarget as HTMLImageElement).src =
                  //     PLACEHOLDER_IMAGE;
                  // }}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
              </Box>

              {/* LABEL */}
              <Typography fontWeight={600} sx={{ color: "#000" }}>
                {c.title}
              </Typography>
            </Box>
          </Link>
        ))}
      </Box>

      {/* ARROWS */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          gap: 2,
          mt: 4,
        }}
      >
        <IconButton
          // onClick={() => scroll("left")}
          sx={{
            border: "1px solid #000",
            width: 42,
            height: 42,
          }}
        >
          <ChevronLeftIcon />
        </IconButton>

        <IconButton
          // onClick={() => scroll("right")}
          sx={{
            border: "1px solid #000",
            width: 42,
            height: 42,
          }}
        >
          <ChevronRightIcon />
        </IconButton>
      </Box>
    </Container>
  );
};

export default CategoryGrid;
