import { HeroBanner } from "@/components/homepage/hero-banner";
import { CategoryCarousel } from "@/components/homepage/category-carousel";
import { DealsOfTheDay } from "@/components/homepage/deals-of-the-day";
import { FeaturedCollection } from "@/components/homepage/featured-collection";
import { PromotionalBanner } from "@/components/homepage/promotional-banner";
import { LifestyleCollections } from "@/components/homepage/lifestyle-collections";
import { BestSellers } from "@/components/homepage/best-sellers";
import { CustomerReviews } from "@/components/homepage/customer-reviews";
import { Newsletter } from "@/components/homepage/newsletter";

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <CategoryCarousel />
      <DealsOfTheDay />
      <PromotionalBanner />
      <FeaturedCollection />
      <LifestyleCollections />
      <BestSellers />
      <CustomerReviews />
      <Newsletter />
    </>
  );
}
