"use client";
import { Box, Grid, Typography } from "@mui/material";

const PreFooter = () => {
  return (
    <Box sx={{ bgcolor: "#fff", borderTop: "1px solid #e0e0e0", py: 6 }}>
      <Box
        className="container"
        sx={{ mx: "auto", px: { xs: 2, sm: 4, md: 8 } }}
      >
        {/* Popular Searches */}
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
            Popular Searches
          </Typography>

          {/* Products */}
          <Typography variant="body2" sx={{ mb: 1.5, color: "text.primary" }}>
            <Box component="span" sx={{ fontWeight: 600 }}>
              Products:
            </Box>{" "}
            Avocado | Strawberry | Pomegranate | Beetroot | Ash gourd | Bottle
            gourd | Lady finger | Potato | Lemon | Dalchini | Fennel seeds |
            Blueberry | Papaya | Dragon fruit | Mushroom | Lettuce
          </Typography>

          {/* Brands */}
          <Typography variant="body2" sx={{ mb: 1.5, color: "text.primary" }}>
            <Box component="span" sx={{ fontWeight: 600 }}>
              Brands:
            </Box>{" "}
            Yakult | My Muse | Aashirvaad Atta | Too Yumm | Lays | Figaro Olive
            Oil | Nandini Milk | Amul | Mother Dairy Near Me | Fortune Oil |
            Superyou | Durex Condoms | Ferns and Petals
          </Typography>

          {/* Categories */}
          <Typography variant="body2" sx={{ mb: 3, color: "text.primary" }}>
            <Box component="span" sx={{ fontWeight: 600 }}>
              Categories:
            </Box>{" "}
            Grocery | Cigarettes | Chips | Curd | Hukka flavour | Paan shop near
            me | Eggs price | Cheese slice | Fresh fruits | Fresh vegetables |
            Refined oil | Butter price | Paneer price
          </Typography>
        </Box>

        {/* Categories Section */}
        <Box sx={{ mt: 5 }}>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
            Categories
          </Typography>

          <Grid container spacing={{ xs: 2, sm: 3, md: 4 }}>
            {[
              "Fruits & Vegetables",
              "Atta, Rice, Oil & Dals",
              "Masala & Dry Fruits",
              "Sweet Cravings",
              "Frozen Food & Ice Creams",
              "Baby Food",
              "Dairy, Bread & Eggs",
              "Cold Drinks & Juices",
              "Munchies",
              "Meats, Fish & Eggs",
              "Breakfast & Sauces",
              "Tea, Coffee & More",
              "Biscuits",
              "Makeup & Beauty",
              "Bath & Body",
              "Cleaning Essentials",
              "Home Needs",
              "Electricals & Accessories",
              "Hygiene & Grooming",
              "Health & Baby Care",
              "Homegrown Brands",
              "Paan Corner",
            ].map((item) => (
              <Grid size={{ xs: 6, sm: 4, md: 3, lg: 2 }} key={item}>
                <Typography
                  variant="body2"
                  sx={{ fontWeight: 500, color: "text.primary" }}
                >
                  {item}
                </Typography>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Box>
    </Box>
  );
};

export default PreFooter;
