import Image from "next/image";
import Link from "next/link";
import { promotionalBanner } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function PromotionalBanner() {
  return (
    <section className="py-12 md:py-16">
      <Container>
        <div className="grid overflow-hidden rounded-2xl border border-border shadow-sm md:grid-cols-2">
          <div className="relative min-h-[260px] md:min-h-[360px]">
            <Image
              src={promotionalBanner.image}
              alt={promotionalBanner.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div className="relative flex flex-col justify-center overflow-hidden bg-primary p-8 text-white md:p-12">
            <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-secondary/25" />
            <div className="pointer-events-none absolute -bottom-16 right-10 h-48 w-48 rotate-12 rounded-3xl bg-white/10" />
            <div className="pointer-events-none absolute bottom-8 left-8 h-16 w-16 rounded-full border-4 border-white/15" />
            <div className="relative">
              <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">
                {promotionalBanner.title}
              </h2>
              <p className="mt-4 max-w-md text-base leading-relaxed text-white/90">
                {promotionalBanner.description}
              </p>
              <Button
                asChild
                size="lg"
                className="mt-8 bg-white text-primary hover:bg-soft-section hover:text-primary-hover"
              >
                <Link href={promotionalBanner.buttonLink}>{promotionalBanner.buttonText}</Link>
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
