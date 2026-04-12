import { Box, Grid, Typography, Stack, Link, IconButton } from "@mui/material";
import Image from "next/image";
import { Facebook, Instagram, LinkedIn, Twitter } from "@mui/icons-material";

const Footer = () => {
  return (
    <>
      {/* Main Footer Section */}
      <Box
        sx={{
          bgcolor: "#fff",
          px: { xs: 3, md: 12 },
          py: 6,
          borderTop: "1px solid #eee",
        }}
      >
        <Grid container spacing={16} alignItems="flex-start">
          {/* Left Section */}
          <Grid size={{ xs: 12, md: 3 }}>
            <Box>
              <Image
                src="/logo.png"
                alt="Online Cake Mart"
                width={120}
                height={120}
              />

              <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
                <IconButton size="small" sx={{ color: "#555" }}>
                  <Instagram />
                </IconButton>
                <IconButton size="small" sx={{ color: "#555" }}>
                  <Twitter />
                </IconButton>
                <IconButton size="small" sx={{ color: "#555" }}>
                  <Facebook />
                </IconButton>
                <IconButton size="small" sx={{ color: "#555" }}>
                  <LinkedIn />
                </IconButton>
              </Stack>

              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mt: 2, lineHeight: 1.7 }}
              >
                fssai lic no: 11224999000872
              </Typography>
            </Box>
          </Grid>

          {/* Column 1 */}
          <Grid size={{ xs: 12, md: 3 }}>
            <Stack spacing={1.5}>
              {[
                "Home",
                "Delivery Areas",
                "Careers",
                "Customer Support",
                "Press",
                "Mojo – a Cake Blog",
              ].map((link) => (
                <Link
                  key={link}
                  href="#"
                  underline="none"
                  color="text.primary"
                  sx={{ fontWeight: 500 }}
                >
                  {link}
                </Link>
              ))}
            </Stack>
          </Grid>

          {/* Column 2 */}
          <Grid size={{ xs: 12, md: 3 }}>
            <Stack spacing={1.5}>
              {[
                "Privacy Policy",
                "Terms of Use",
                "Responsible Disclosure Policy",
                "Sell on Online Cake Mart",
                "Deliver with Online Cake Mart",
                "Franchise with Online Cake Mart",
              ].map((link) => (
                <Link
                  key={link}
                  href="#"
                  underline="none"
                  color="text.primary"
                  sx={{ fontWeight: 500 }}
                >
                  {link}
                </Link>
              ))}
            </Stack>
          </Grid>

          {/* Right Section */}
          <Grid size={{ xs: 12, md: 3 }}>
            <Typography variant="subtitle1" fontWeight="bold" sx={{ mb: 2 }}>
              Download App
            </Typography>

            <Stack spacing={2}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  border: "1px solid #ddd",
                  borderRadius: 2,
                  px: 2,
                  py: 1,
                  width: 220,
                }}
              >
                <Image
                  src="/playstore.png"
                  alt="Play Store"
                  width={30}
                  height={30}
                />
                <Typography sx={{ ml: 2, fontWeight: 500 }}>
                  Get it on Play Store
                </Typography>
              </Box>

              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  border: "1px solid #ddd",
                  borderRadius: 2,
                  px: 2,
                  py: 1,
                  width: 220,
                }}
              >
                <Image
                  src="/appstore.png"
                  alt="App Store"
                  width={30}
                  height={30}
                />
                <Typography sx={{ ml: 2, fontWeight: 500 }}>
                  Get it on App Store
                </Typography>
              </Box>
            </Stack>
          </Grid>
        </Grid>
      </Box>

      {/* Bottom Bar */}
      <Box
        textAlign="center"
        py={3}
        bgcolor="grey.100"
        borderTop="1px solid #e0e0e0"
      >
        <Typography variant="body2" color="text.secondary">
          © {new Date().getFullYear()} Online Cake Mart — Made with ❤️ in India
        </Typography>
      </Box>
    </>
  );
};

export default Footer;
