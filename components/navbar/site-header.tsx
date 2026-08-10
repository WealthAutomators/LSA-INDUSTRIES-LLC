"use client";

import { useEffect, useState } from "react";
import { AnnouncementBar } from "@/components/navbar/announcement-bar";
import { UtilityBar } from "@/components/navbar/utility-bar";
import { Navbar } from "@/components/navbar/navbar";
import { SearchBar } from "@/components/navbar/search-bar";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="sticky top-0 z-50">
      <AnnouncementBar />
      <div
        className={cn(
          "bg-white transition-shadow duration-300",
          scrolled ? "shadow-md shadow-slate-900/8" : "shadow-none"
        )}
      >
        <UtilityBar />
        <Navbar />
        <SearchBar />
      </div>
    </div>
  );
}
