"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { lifestyleCollections } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

export function LifestyleCollections() {
  return (
    <section className="bg-soft-section/50 py-12 md:py-16">
      <Container>
        <SectionHeading
          title="Shop By Lifestyle"
          subtitle="Collections built around the way you live, work, and unwind."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {lifestyleCollections.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="group relative aspect-[16/10] overflow-hidden rounded-2xl"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/25 to-transparent transition-opacity duration-300 group-hover:from-slate-950/90" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                <div>
                  <h3 className="text-lg font-extrabold text-white">{item.title}</h3>
                  <p className="mt-1 text-sm text-white/80">{item.description}</p>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-primary transition-transform duration-300 group-hover:scale-110">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
