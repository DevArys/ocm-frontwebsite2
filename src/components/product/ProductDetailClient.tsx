"use client";

import React, { useState } from "react";
import { ProductType } from "@/types/product.types";
import {
  Box,
  Container,
  Typography,
  Button,
  CardMedia,
  Stack,
  Chip,
  Rating,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Paper,
} from "@mui/material";
import Link from "next/link";
import StarIcon from "@mui/icons-material/Star";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import CakeIcon from "@mui/icons-material/Cake";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";

import type {
  EggType,
  DeliveryDateType,
  SlotType,
  TabType,
} from "@/types/productDetail.types";
// import { products } from "@/lib/products";

const ProductDetailClient = ({
  product,
}: {
  product: ProductType | undefined;
}) => {
  const [deliveryDate, setDeliveryDate] = useState<DeliveryDateType>("today");
  const [message, setMessage] = useState<string>("");
  const [selectedSlot, setSelectedSlot] = useState<SlotType | null>(null);
  const [eggType, setEggType] = useState<EggType>(null);
  const [tab, setTab] = useState<TabType>("description");
  const [pincode, setPincode] = useState<string>("");
  const [verified, setVerified] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  if (!product) {
    return (
      <Container sx={{ py: 8, textAlign: "center" }}>
        <Typography variant="h6" color="error">
          Product not found!
        </Typography>

        <Link href="/products">
          <Button variant="outlined" sx={{ mt: 2 }}>
            Back to Products
          </Button>
        </Link>
      </Container>
    );
  }

  // eslint-disable-next-line react-hooks/purity
  const discountPercent =
    product.discount ?? 15 + Math.floor(Math.random() * 10);
  const discountedPrice = product.discountPrice;
  const originalPrice = Math.round(
    (discountedPrice ?? 0 * (100 + discountPercent)) / 100,
  );
  const formattedDiscount = discountedPrice?.toLocaleString("en-IN");
  const formattedOriginal = originalPrice.toLocaleString("en-IN");

  const handleSlotSelect = (slot: SlotType) => setSelectedSlot(slot);
  const handleSlotChange = () => setSelectedSlot(null);

  const handleVerifyPincode = () => {
    if (pincode === "800002") {
      setVerified(true);
      setError("");
    } else if (pincode.trim().length === 6) {
      setVerified(false);
      setError("Sorry, delivery not available for this pincode.");
    } else {
      setVerified(false);
      setError("Please enter a valid 6-digit pincode.");
    }
  };

  return (
    <Container sx={{ py: 4 }}>
      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={4}
        alignItems={{ xs: "center", md: "flex-start" }}
      >
        {/* Left Section */}
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} flex={1}>
          {/* Thumbnails */}
          <Stack
            spacing={1}
            direction={{ xs: "row", md: "column" }}
            sx={{
              width: { xs: "100%", md: "80px" },
              overflowX: { xs: "auto", md: "visible" },
            }}
          >
            {[...Array(4)].map((_, i) => (
              <CardMedia
                key={i}
                component="img"
                image={
                  product.images && product.images.length > 0
                    ? `https://imindsbucket.s3.ap-south-1.amazonaws.com/${product.images[i % product.images.length]}`
                    : "/images/cakep.webp"
                }
                alt={`/images/cakep.webp`}
                sx={{
                  width: 80,
                  height: 80,
                  borderRadius: 2,
                  border: "1px solid #eee",
                  cursor: "pointer",
                  objectFit: "cover",
                  flexShrink: 0,
                }}
              />
            ))}
          </Stack>

          {/* Main Image */}
          <CardMedia
            component="img"
            image={
              product.images && product.images.length > 0
                ? `https://imindsbucket.s3.ap-south-1.amazonaws.com/${product.images[0]}`
                : "/images/cakep.webp"
            }
            alt={`/images/cakep.webp`}
            sx={{
              width: "100%",
              maxWidth: "450px",
              borderRadius: 3,
              boxShadow: "0 4px 14px rgba(0,0,0,0.1)",
            }}
          />
        </Stack>

        {/* Right Section */}
        <Box flex={1}>
          <Typography variant="h5" fontWeight={700} mb={1}>
            {product.name}
          </Typography>

          {/* Ratings */}
          <Stack direction="row" alignItems="center" spacing={1} mb={2}>
            <Rating value={4.5} precision={0.5} readOnly size="small" />
            <Typography fontWeight={600}>4.5</Typography>
            <Typography color="primary" fontSize={14}>
              72 Reviews
            </Typography>
          </Stack>

          {/* Price */}
          <Stack direction="row" spacing={1} alignItems="center" mb={2}>
            <Typography variant="h5" fontWeight={700} color="#1b5e20">
              ₹{formattedDiscount}
            </Typography>
            <Typography sx={{ textDecoration: "line-through", color: "#888" }}>
              ₹{formattedOriginal}
            </Typography>
            <Chip label={`${discountPercent}% Off`} color="success" />
          </Stack>

          {/* Cake Type */}
          <Typography fontWeight={700} mb={1}>
            Choose Cake Type
          </Typography>
          <Stack direction="row" spacing={2} mb={3}>
            {[
              {
                label: "With Egg",
                value: "egg",
                color: "#e53935",
                hover: "#ffebee",
              },
              {
                label: "Eggless",
                value: "eggless",
                color: "#43a047",
                hover: "#e8f5e9",
              },
            ].map((option) => {
              const isSelected = eggType === option.value;
              return (
                <Box
                  key={option.value}
                  onClick={() => setEggType(option.value as EggType)}
                  sx={{
                    px: 3,
                    py: 1.2,
                    borderRadius: "30px",
                    border: isSelected
                      ? `2px solid ${option.color}`
                      : "1px solid #ccc",
                    bgcolor: isSelected ? option.hover : "#fff",
                    cursor: "pointer",
                    fontWeight: 600,
                  }}
                >
                  {option.label}
                </Box>
              );
            })}
          </Stack>

          {/* Location */}
          <Typography fontWeight={700} mb={1}>
            Gift Receiver’s Location
          </Typography>

          <Stack direction="row" spacing={1} mb={1}>
            <TextField
              size="small"
              placeholder="Enter Pincode"
              value={pincode}
              sx={{ width: 160 }}
              onChange={(e) => setPincode(e.target.value)}
            />
            <Button variant="contained" onClick={handleVerifyPincode}>
              Check
            </Button>
          </Stack>

          {verified && (
            <Stack direction="row" alignItems="center" spacing={1} mb={2}>
              <LocationOnIcon color="success" />
              <Typography variant="body2">800002, Patna, Bihar</Typography>
            </Stack>
          )}

          {error && (
            <Typography variant="body2" color="error" mb={2}>
              {error}
            </Typography>
          )}

          {/* Delivery Date */}
          <Typography fontWeight={700} mb={1}>
            Select Delivery Date
          </Typography>

          <ToggleButtonGroup
            value={deliveryDate}
            exclusive
            onChange={(_, val) => val && setDeliveryDate(val)}
            sx={{ mb: 3, flexWrap: "wrap", gap: 1 }}
          >
            <ToggleButton value="today">
              Today • {new Date().getDate()} Nov
            </ToggleButton>
            <ToggleButton value="tomorrow">
              Tomorrow • {new Date().getDate() + 1} Nov
            </ToggleButton>
            <ToggleButton value="later">Later</ToggleButton>
          </ToggleButtonGroup>

          {/* Slots */}
          {!selectedSlot ? (
            <Box
              sx={{
                border: "1px solid #e0e0e0",
                borderRadius: 2,
                overflow: "hidden",
                display: "flex",
                flexDirection: { xs: "column", sm: "row" },
                mb: 3,
              }}
            >
              <Box sx={{ flex: 1, bgcolor: "#fafaf5", p: 2 }}>
                <Typography fontWeight={700}>Standard-Delivery</Typography>
                <Typography color="text.secondary">₹99</Typography>
              </Box>
              <Box sx={{ flex: 2, p: 2 }}>
                <Typography fontWeight={600} mb={1}>
                  SELECT AN OPTION
                </Typography>

                <Stack spacing={1}>
                  {/* Slot 1 */}
                  <Box display="flex" alignItems="center" gap={1}>
                    <TextField
                      type="radio"
                      name="slot"
                      onChange={() =>
                        handleSlotSelect({
                          date: deliveryDate,
                          time: "07:00 - 21:00 Hrs",
                          type: "Standard-Delivery",
                          price: 99,
                        })
                      }
                    />
                    <label>07:00 - 21:00 Hrs</label>
                  </Box>

                  {/* Tomorrow */}
                  {deliveryDate === "tomorrow" && (
                    <Box display="flex" alignItems="center" gap={1}>
                      <TextField
                        type="radio"
                        name="slot"
                        onChange={() =>
                          handleSlotSelect({
                            date: "Tomorrow",
                            time: "09:00 - 22:00 Hrs",
                            type: "Standard-Delivery",
                            price: 99,
                          })
                        }
                      />
                      <label>09:00 - 22:00 Hrs</label>
                    </Box>
                  )}

                  {/* Later */}
                  {deliveryDate === "later" && (
                    <Box display="flex" alignItems="center" gap={1}>
                      <TextField
                        type="radio"
                        name="slot"
                        onChange={() =>
                          handleSlotSelect({
                            date: "Custom Date",
                            time: "Any Time (After 2 Days)",
                            type: "Standard-Delivery",
                            price: 99,
                          })
                        }
                      />
                      <label>Select Custom Date</label>
                    </Box>
                  )}
                </Stack>
              </Box>
            </Box>
          ) : (
            <Paper
              elevation={0}
              sx={{
                p: 2,
                mb: 3,
                display: "flex",
                justifyContent: "space-between",
                border: "1px solid #e0e0e0",
                borderRadius: 2,
              }}
            >
              <Stack direction="row" spacing={1} alignItems="center">
                <CalendarMonthIcon />
                <Typography>
                  {selectedSlot.date}, {selectedSlot.time} • ₹
                  {selectedSlot.price}
                </Typography>
              </Stack>
              <Button onClick={handleSlotChange}>Change</Button>
            </Paper>
          )}

          {/* Cake Message */}
          <Typography fontWeight={700} mb={1}>
            Message On Cake
          </Typography>

          <TextField
            fullWidth
            size="small"
            placeholder="Message On Cake"
            value={message}
            onChange={(e) => setMessage(e.target.value.slice(0, 25))}
            helperText={`${message.length}/25`}
            InputProps={{
              startAdornment: <CakeIcon sx={{ mr: 1 }} />,
            }}
          />
          <Button
            variant="contained"
            size="large"
            sx={{
              bgcolor: "#d81774",
              color: "#fff",
              "&:hover": { bgcolor: "#d81774" },
              alignSelf: "stretch",
            }}
          >
            Add to Cart
          </Button>
          <Button
            variant="outlined"
            size="large"
            sx={{
              //   mt: 2,
              alignSelf: "stretch",
              bgcolor: "#fff",
              ml: 2,
              borderColor: "#d81774",
              color: "#d81774",
              "&:hover": { bgcolor: "#fff" },
            }}
          >
            Buy Now
          </Button>
        </Box>
      </Stack>
    </Container>
  );
};

export default ProductDetailClient;
