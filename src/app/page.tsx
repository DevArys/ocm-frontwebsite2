import HeroSlider from "@/components/home/HeroSlider";
import CategoryGrid from "@/components/home/CategoryGrid";
import BestSelling from "@/components/home/BestSelling";
import FestivalBanner from "@/components/home/FestivalBanner";
import FestivalCarousel from "@/components/home/FestivalCarousel";
import OfferBanner from "@/components/home/OfferBanner";
import ServiceHighlights from "@/components/home/ServiceHighlights";
import ShopByOccasion from "@/components/home/ShopByOccasion";
import WhyChooseUs from "@/components/home/WhyChooseUs";
// import FeaturedProducts from "@/components/home/FeaturedProducts";
// import OfferBanner from "@/components/home/OfferBanner";
// import BestSellers from "@/components/home/BestSellers";
// import NewArrivals from "@/components/home/NewArrivals";
// import Testimonials from "@/components/home/Testimonials";
// import Newsletter from "@/components/home/Newsletter";

const HomePage = async () => {
  return (
    <>
      <FestivalCarousel />
      <WhyChooseUs />
      <HeroSlider />
      <CategoryGrid />
      <FestivalBanner />
      <BestSelling />
      <OfferBanner />
      <ShopByOccasion />

      <ServiceHighlights />

      {/* <FeaturedProducts />
      <OfferBanner />
      <BestSellers />
      <NewArrivals />
      <Testimonials />
      <Newsletter /> */}
    </>
  );
};

export default HomePage;
