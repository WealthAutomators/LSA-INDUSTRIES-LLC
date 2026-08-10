"use client";

import { homepageTrendingSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Carousel } from "@/components/ui/carousel";
import { ProductCard } from "@/components/product/product-card";

export function DealsOfTheDay() {
  const trending = getProductsBySlugs(homepageTrendingSlugs);

  return (
    <section className="bg-soft-section/60 py-12 md:py-16">
      <Container>
        <SectionHeading
          title="Trending Now"
          subtitle="Fresh picks customers are loving this week."
          viewMoreLink="/new-arrivals"
        />
        <Carousel slidesToShow={4} className="px-8">
          {trending.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </Carousel>
      </Container>
    </section>
  );
}
