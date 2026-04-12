"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import { Box, Typography, Button } from "@mui/material";
import Image from "next/image";

import "swiper/css";
import "swiper/css/navigation";

const slides = [
  {
    title: "Happy New Year 2026",
    subtitle:
      "Make your countdown sweeter. Our cakes are the perfect way to welcome the year in style.",
    img: "/images/omc1.jpg",
    offer: "10% OFF | COUPON: YUMMY10",
    btn: "ORDER NOW",
  },
  {
    title: "Happy New Year 2026",
    subtitle:
      "Make your countdown sweeter. Our cakes are the perfect way to welcome the year in style.",
    img: "/images/omc1.jpg",
    offer: "10% OFF | COUPON: YUMMY10",
    btn: "ORDER NOW",
  },
];
const FestivalCarousel = () => {
  return (
    <Box sx={{ width: "100%", mt: 2 }}>
      <Swiper
        modules={[Autoplay, Navigation]}
        autoplay={{ delay: 4000 }}
        loop
        navigation
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            {/* SLIDE WRAPPER */}
            <Box
              sx={{
                position: "relative",
                minHeight: { xs: 360, md: 480 },
                width: "100%",
                display: "flex", // ✅ FLEXBOX
                alignItems: "center", // vertical center
                justifyContent: "flex-start", // text left
              }}
            >
              {/* BACKGROUND IMAGE */}
              <Image
                src={slide.img}
                alt={slide.title}
                fill
                priority
                style={{ objectFit: "cover" }}
              />

              {/* OVERLAY */}
              <Box
                sx={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(90deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.35) 55%, rgba(0,0,0,0) 100%)",
                }}
              />

              {/* CONTENT (FLEX ITEM) */}
              <Box
                sx={{
                  position: "relative",
                  zIndex: 2,
                  display: "flex", // ✅ FLEXBOX
                  flexDirection: "column",
                  gap: 1.5,
                  px: { xs: 2, md: 8 },
                  maxWidth: 560,
                  color: "#fff",
                  textAlign: { xs: "center", md: "left" },
                }}
              >
                <Typography
                  fontWeight="bold"
                  sx={{ fontSize: { xs: "26px", md: "42px" } }}
                >
                  {slide.title}
                </Typography>

                <Typography sx={{ opacity: 0.95 }}>{slide.subtitle}</Typography>

                <Box
                  sx={{
                    alignSelf: { xs: "center", md: "flex-start" },
                    px: 2,
                    py: 0.7,
                    bgcolor: "#8b3d1c",
                    borderRadius: 3,
                    fontSize: 14,
                    width: "fit-content",
                  }}
                >
                  {slide.offer}
                </Box>

                <Button
                  variant="contained"
                  sx={{
                    mt: 1,
                    px: 4,
                    py: 1.2,
                    bgcolor: "#8b3d1c",
                    borderRadius: 5,
                    width: "fit-content",
                    alignSelf: { xs: "center", md: "flex-start" },
                    "&:hover": { bgcolor: "#6f2f14" },
                  }}
                >
                  {slide.btn}
                </Button>
              </Box>
            </Box>
          </SwiperSlide>
        ))}
      </Swiper>
    </Box>
  );
};

export default FestivalCarousel;
