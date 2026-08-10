"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { categories } from "@/data/categories";
import { homepageCategorySlugs } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Carousel } from "@/components/ui/carousel";

export function CategoryCarousel() {
  const homepageCategories = categories.filter((c) =>
    (homepageCategorySlugs as readonly string[]).includes(c.slug)
  );

  return (
    <section className="bg-white py-10 md:py-12">
      <Container>
        <SectionHeading
          title="Shop Popular Categories"
          subtitle="Browse everyday essentials across home, work, beauty, and more."
        />
        <Carousel slidesToShow={5} showArrows className="px-8">
          {homepageCategories.map((category) => (
            <Link
              key={category.id}
              href={`/categories/${category.slug}`}
              className="group block overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <div className="relative aspect-[5/4] overflow-hidden bg-muted">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 768px) 50vw, 20vw"
                />
              </div>
              <div className="flex items-center justify-between gap-2 px-3.5 py-3">
                <span className="text-sm font-bold text-foreground">{category.name}</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-soft-section text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </Carousel>
      </Container>
    </section>
  );
}
