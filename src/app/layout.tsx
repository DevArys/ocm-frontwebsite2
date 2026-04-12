import type { Metadata } from "next";
// import ThemeProviderClient from "./ThemeProviderClient";
import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";
//import HeroBanner from "@/components/HeroBanner";
import PreFooter from "@/components/footer/PreFooter";
import { Container } from "@mui/material";
import ClientThemeWrapper from "@/components/theme/ClientThemeWrapper";

export const metadata: Metadata = {
  title: "Online Cake Mart – Fresh Cakes & Pizza Delivery",
  description:
    "Order fresh cakes, pastries, and pizzas online in patna. Fast delivery in your city.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ClientThemeWrapper>
          <Header />
          {/* <HeroBanner /> */}

          <Container maxWidth="lg" sx={{ minHeight: "70vh", mt: 4 }}>
            {children}
          </Container>

          <PreFooter />
          <Footer />
        </ClientThemeWrapper>
      </body>
    </html>
  );
}
