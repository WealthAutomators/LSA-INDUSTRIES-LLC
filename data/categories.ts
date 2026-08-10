import { Category } from "@/types";

export const categories: Category[] = [
  {
    id: "1",
    slug: "home",
    name: "Home",
    image: "/categories/home.jpg",
    description: "Everyday essentials that keep your space organized and comfortable.",
    productCount: 0,
  },
  {
    id: "2",
    slug: "kitchen",
    name: "Kitchen",
    image: "/categories/kitchen.jpg",
    description: "Practical tools and accessories for cooking and countertop organization.",
    productCount: 0,
  },
  {
    id: "3",
    slug: "bathroom",
    name: "Bathroom",
    image: "/categories/bathroom.jpg",
    description: "Smart storage and clean-living bathroom essentials.",
    productCount: 0,
  },
  {
    id: "4",
    slug: "electronics",
    name: "Electronics",
    image: "/categories/electronics.jpg",
    description: "Useful tech for charging, lighting, and connected living.",
    productCount: 0,
  },
  {
    id: "5",
    slug: "office",
    name: "Office",
    image: "/categories/office.jpg",
    description: "Workspace upgrades for focus, comfort, and productivity.",
    productCount: 0,
  },
  {
    id: "6",
    slug: "beauty",
    name: "Beauty",
    image: "/categories/beauty.jpg",
    description: "Organizers and accessories for your everyday beauty routine.",
    productCount: 0,
  },
  {
    id: "7",
    slug: "sports",
    name: "Sports",
    image: "/categories/sports.jpg",
    description: "Training and recovery gear for an active lifestyle.",
    productCount: 0,
  },
  {
    id: "8",
    slug: "outdoor",
    name: "Outdoor",
    image: "/categories/outdoor.jpg",
    description: "Portable gear for weekends, camping, and backyard living.",
    productCount: 0,
  },
  {
    id: "9",
    slug: "toys",
    name: "Toys",
    image: "/categories/toys.jpg",
    description: "Educational play sets that spark curiosity and creativity.",
    productCount: 0,
  },
  {
    id: "10",
    slug: "pet",
    name: "Pet",
    image: "/categories/pet.jpg",
    description: "Practical supplies for happy, well-cared-for pets.",
    productCount: 0,
  },
  {
    id: "11",
    slug: "baby",
    name: "Baby",
    image: "/categories/baby.jpg",
    description: "Thoughtful nursery and feeding essentials for little ones.",
    productCount: 0,
  },
  {
    id: "12",
    slug: "health",
    name: "Health",
    image: "/categories/health.jpg",
    description: "Wellness products that support comfort and recovery.",
    productCount: 0,
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
