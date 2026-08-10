import Link from "next/link";
import { announcement } from "@/data/homepage";

export function AnnouncementBar() {
  return (
    <div className="bg-primary text-white">
      <div className="mx-auto flex h-8 max-w-7xl items-center justify-center gap-3 px-4 text-center text-xs font-medium sm:text-[13px]">
        <span>{announcement.text}</span>
        <Link
          href={announcement.ctaLink}
          className="hidden font-semibold underline-offset-2 hover:underline sm:inline"
        >
          {announcement.ctaText}
        </Link>
      </div>
    </div>
  );
}
