"use client";

import { homepageBestsellerSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProductCard } from "@/components/product/product-card";

export function BestSellers() {
  const bestsellers = getProductsBySlugs(homepageBestsellerSlugs);

  return (
    <section className="bg-white py-12 md:py-16">
      <Container>
        <SectionHeading title="Best Sellers" viewMoreLink="/best-sellers" />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
          {bestsellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Container>
    </section>
  );
}
