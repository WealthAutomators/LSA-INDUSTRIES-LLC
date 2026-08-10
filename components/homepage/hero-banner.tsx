"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { heroSlides } from "@/data/homepage";
import { Button } from "@/components/ui/button";
import { Carousel } from "@/components/ui/carousel";
import { Container } from "@/components/ui/container";

export function HeroBanner() {
  return (
    <section className="bg-background py-5 md:py-7">
      <Container>
        <Carousel
          autoplay
          autoplayDelay={7000}
          showDots
          showArrows
          className="w-full"
          slideClassName="px-0"
        >
          {heroSlides.map((slide) => (
            <div
              key={slide.id}
              className="relative aspect-[16/9] min-h-[320px] w-full overflow-hidden rounded-2xl sm:min-h-[380px] md:aspect-[21/9] md:min-h-[420px]"
            >
              <Image
                src={slide.image}
                alt={slide.headline}
                fill
                className="object-cover"
                priority={slide.id === "1"}
                sizes="(max-width: 1280px) 100vw, 1200px"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950/70 via-slate-950/35 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 md:inset-y-0 md:left-0 md:flex md:max-w-lg md:items-end md:p-10">
                <motion.div
                  className="rounded-2xl bg-white/95 p-5 shadow-lg backdrop-blur-sm sm:p-6 md:p-7"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45 }}
                >
                  <h1 className="text-2xl font-extrabold leading-tight tracking-tight text-foreground sm:text-3xl md:text-4xl">
                    {slide.headline}
                  </h1>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                    {slide.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    <Button asChild size="default">
                      <Link href={slide.ctaLink}>{slide.ctaText}</Link>
                    </Button>
                    {slide.secondaryCtaText && slide.secondaryCtaLink && (
                      <Button asChild size="default" variant="secondary">
                        <Link href={slide.secondaryCtaLink}>{slide.secondaryCtaText}</Link>
                      </Button>
                    )}
                  </div>
                </motion.div>
              </div>
            </div>
          ))}
        </Carousel>
      </Container>
    </section>
  );
}
