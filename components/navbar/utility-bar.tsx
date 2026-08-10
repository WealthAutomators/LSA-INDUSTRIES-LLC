import Link from "next/link";
import { utilityLinks } from "@/data/navigation";
import { Container } from "@/components/ui/container";

export function UtilityBar() {
  return (
    <div className="hidden border-b border-border bg-white md:block">
      <Container>
        <div className="flex h-9 items-center justify-end gap-5">
          {utilityLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-xs font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </Container>
    </div>
  );
}
