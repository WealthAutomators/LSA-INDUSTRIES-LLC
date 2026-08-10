import { testimonials } from "@/data/testimonials";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { StarRating } from "@/components/ui/star-rating";
import { BadgeCheck } from "lucide-react";

export function CustomerReviews() {
  return (
    <section className="bg-soft-section/70 py-12 md:py-16">
      <Container>
        <SectionHeading
          title="Customer Reviews"
          subtitle="Real feedback from shoppers who found everyday essentials here."
          centered
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.slice(0, 4).map((t) => (
            <div
              key={t.id}
              className="rounded-2xl border border-border bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-md"
            >
              <StarRating rating={t.rating} showCount={false} size="sm" />
              <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-secondary">
                <BadgeCheck className="h-3.5 w-3.5" />
                Verified Purchase
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">&ldquo;{t.text}&rdquo;</p>
              <p className="mt-4 text-sm font-bold text-foreground">{t.name}</p>
              <p className="text-xs text-muted-foreground">{t.location}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
