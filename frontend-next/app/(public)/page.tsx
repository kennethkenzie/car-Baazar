import Hero from "@/components/sections/Hero";
import FeaturedCategories from "@/components/sections/FeaturedCategories";
import FeaturedListings from "@/components/sections/FeaturedListings";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import CTASection from "@/components/sections/CTASection";
import { getVehicles } from "@/lib/api";

export default async function HomePage() {
  const { data: latestVehicles } = await getVehicles({
    sort: "newest",
    perPage: 4,
  });

  return (
    <>
      <Hero />
      <FeaturedCategories />
      <FeaturedListings
        title="Latest Arrivals"
        description="Browse the newest cars and vans recently added to our stock."
        vehicles={latestVehicles}
        href="/cars"
      />
      <WhyChooseUs />
      <CTASection />
    </>
  );
}
