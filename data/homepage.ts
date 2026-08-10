import {
  Feature,
  HeroSlide,
  PromoBanner,
} from "@/types";

export const announcement = {
  text: "Free Shipping On Qualifying Orders",
  ctaText: "Shop Now →",
  ctaLink: "/shop",
};

export const heroSlides: HeroSlide[] = [
  {
    id: "1",
    image: "/hero/hero-1.jpg",
    headline: "Everything For Everyday Living.",
    description:
      "Shop our latest collection of useful products for home, work and life — curated for quality and everyday value.",
    ctaText: "Shop Now",
    ctaLink: "/shop",
    secondaryCtaText: "Explore Deals",
    secondaryCtaLink: "/shop?sale=true",
  },
  {
    id: "2",
    image: "/hero/hero-2.jpg",
    headline: "Smart Home Favorites.",
    description:
      "From charging hubs to smart plugs, upgrade the tech you use every day with bright, practical picks.",
    ctaText: "Shop Electronics",
    ctaLink: "/categories/electronics",
    secondaryCtaText: "View All",
    secondaryCtaLink: "/shop",
  },
  {
    id: "3",
    image: "/hero/hero-3.jpg",
    headline: "Workspace Upgrades.",
    description:
      "Laptop stands, desk mats, and organizers that make work-from-home feel polished and productive.",
    ctaText: "Shop Office",
    ctaLink: "/categories/office",
    secondaryCtaText: "Best Sellers",
    secondaryCtaLink: "/best-sellers",
  },
  {
    id: "4",
    image: "/hero/hero-4.jpg",
    headline: "Weekend & Outdoor Ready.",
    description:
      "Lanterns, picnic tables, and portable gear for parks, camping trips, and sunny backyard days.",
    ctaText: "Shop Outdoor",
    ctaLink: "/categories/outdoor",
    secondaryCtaText: "New Arrivals",
    secondaryCtaLink: "/new-arrivals",
  },
];

export const features: Feature[] = [
  {
    id: "1",
    icon: "truck",
    title: "Fast Shipping",
    description: "Free shipping on qualifying orders. Delivered in 3–5 business days.",
  },
  {
    id: "2",
    icon: "shield",
    title: "Secure Checkout",
    description: "Your payment information is protected with industry-standard encryption.",
  },
  {
    id: "3",
    icon: "rotate",
    title: "Easy Returns",
    description: "Hassle-free 30-day returns on most items. We make it simple.",
  },
  {
    id: "4",
    icon: "headphones",
    title: "Customer Support",
    description: "Our friendly team is available Mon–Fri to help with orders and questions.",
  },
  {
    id: "5",
    icon: "star",
    title: "Trusted Quality",
    description: "Every product is carefully selected for quality, value, and reliability.",
  },
];

export const homepageCategorySlugs = [
  "home",
  "electronics",
  "kitchen",
  "office",
  "beauty",
  "bathroom",
  "sports",
  "toys",
  "pet",
  "outdoor",
] as const;

export const homepageTrendingSlugs = [
  "closet-led-lights",
  "kitchen-scale-pro",
  "usbc-hub-7port",
  "laptop-stand-aluminum",
  "magnetic-tiles-set",
  "vanity-mirror-led",
  "camping-lantern-led",
  "milk-frother",
] as const;

export const homepageFeaturedSlugs = [
  "folding-side-table",
  "mini-power-station",
  "makeup-tower",
  "woven-storage-baskets",
  "spice-carousel",
  "desk-mat-extended",
  "auto-soap-dispenser",
  "picnic-table-fold",
  "pet-travel-bowls",
  "resistance-bands",
] as const;

export const homepageBestsellerSlugs = [
  "motion-night-light",
  "usbc-hub-7port",
  "laptop-stand-aluminum",
  "magnetic-tiles-set",
  "vanity-mirror-led",
  "woven-storage-baskets",
  "smart-plug-duo",
  "bath-towel-set",
] as const;

export const homepageNewArrivalSlugs = [
  "closet-led-lights",
  "drawer-organizer-set",
  "kitchen-scale-pro",
  "silicone-storage-set",
  "auto-soap-dispenser",
  "mini-power-station",
  "cable-clip-kit",
  "camping-lantern-led",
] as const;

export const promotionalBanner: PromoBanner = {
  id: "1",
  title: "Upgrade Your Everyday.",
  description:
    "Discover bright, useful products that make home, work, and weekends easier — all in one trusted marketplace.",
  buttonText: "Shop The Collection",
  buttonLink: "/shop",
  image: "/banners/promo-split.jpg",
};

export const lifestyleCollections = [
  {
    id: "1",
    title: "Work From Home",
    description: "Desk upgrades for focus and comfort",
    image: "/banners/lifestyle-wfh.jpg",
    href: "/categories/office",
  },
  {
    id: "2",
    title: "Fresh Kitchen",
    description: "Tools that make cooking simpler",
    image: "/banners/lifestyle-kitchen.jpg",
    href: "/categories/kitchen",
  },
  {
    id: "3",
    title: "Smart Living",
    description: "Connected essentials for modern homes",
    image: "/banners/lifestyle-smart.jpg",
    href: "/categories/electronics",
  },
  {
    id: "4",
    title: "Weekend Outdoors",
    description: "Gear for parks, camping, and travel",
    image: "/banners/lifestyle-outdoor.jpg",
    href: "/categories/outdoor",
  },
  {
    id: "5",
    title: "Family Essentials",
    description: "Everyday picks for kids and home",
    image: "/banners/lifestyle-family.jpg",
    href: "/shop",
  },
  {
    id: "6",
    title: "Everyday Organization",
    description: "Storage that keeps life tidy",
    image: "/banners/lifestyle-organize.jpg",
    href: "/categories/home",
  },
];

export const featuredCollection = {
  title: "Picked For You",
  description: "Hand-selected favorites across home, tech, beauty, and more.",
  bannerImage: "/banners/featured.jpg",
  categorySlug: "home",
};

export const bestSellerTabs = [
  { label: "All", slug: "all" },
  { label: "Home", slug: "home" },
  { label: "Electronics", slug: "electronics" },
  { label: "Kitchen", slug: "kitchen" },
  { label: "Beauty", slug: "beauty" },
];

export const newsletter = {
  title: "Discover What's New.",
  description:
    "Get new arrivals, special offers and useful product recommendations delivered to your inbox.",
  placeholder: "Enter your email address",
  buttonText: "Subscribe",
};

export const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];

/** @deprecated kept for compatibility with older homepage components */
export const dealsEndTime = new Date(Date.now() + 1000 * 60 * 60 * 18).toISOString();
export const homepageDealsSlugs = homepageTrendingSlugs;
export const aboutSection = {
  title: "Better Products. Better Everyday.",
  description:
    "LSA INDUSTRIES LLC brings together practical products for home, work, and family life — all in one bright, easy-to-shop marketplace.",
  checklist: [
    "Wide selection across home, tech, kitchen, and more",
    "Competitive prices on everyday essentials",
    "Fast, reliable shipping nationwide",
    "Friendly customer support team",
  ],
  buttonText: "Learn More About Us",
  buttonLink: "/about",
  image: "/banners/about.jpg",
};
