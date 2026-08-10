import { Product } from "@/types";
import { categories } from "./categories";

export const products: Product[] = [
  // —— NEW (80%) ——
  {
    id: "p1",
    slug: "closet-led-lights",
    name: "Rechargeable Closet Light Strip",
    category: "Home",
    categorySlug: "home",
    images: ["/products/closet-led-lights-1.jpg", "/products/closet-led-lights-2.jpg"],
    description:
      "Stick-on LED closet lights with motion sensing and USB-C rechargeable battery. Brighten dark cabinets, wardrobes, and pantries without hardwiring.",
    features: ["Motion & light sensor", "USB-C rechargeable", "Magnetic mount", "Adjustable brightness"],
    specifications: { Length: "12 in", Battery: "1200mAh", Sensor: "Motion + ambient", Color: "Warm White" },
    price: 24.99,
    salePrice: 19.99,
    rating: 4.7,
    reviews: 186,
    stock: 140,
    badge: "Sale",
    featured: true,
    newArrival: true,
    sku: "LSA-HM-001",
  },
  {
    id: "p2",
    slug: "woven-storage-baskets",
    name: "Decorative Woven Storage Baskets",
    category: "Home",
    categorySlug: "home",
    images: ["/products/woven-storage-baskets-1.jpg", "/products/woven-storage-baskets-2.jpg"],
    description:
      "Set of three nested woven baskets with cotton liners. Perfect for blankets, toys, laundry, or open-shelf organization with a soft natural look.",
    features: ["Set of 3 nested sizes", "Removable liners", "Sturdy handles", "Natural fiber weave"],
    specifications: { Sizes: "S / M / L", Material: "Paper rope + cotton", Care: "Spot clean", Color: "Natural" },
    price: 39.99,
    rating: 4.6,
    reviews: 142,
    stock: 90,
    featured: true,
    bestseller: true,
    sku: "LSA-HM-002",
  },
  {
    id: "p3",
    slug: "drawer-organizer-set",
    name: "Modular Drawer Organizer Set",
    category: "Home",
    categorySlug: "home",
    images: ["/products/drawer-organizer-set-1.jpg", "/products/drawer-organizer-set-2.jpg"],
    description:
      "Interlocking drawer trays that customize any dresser or kitchen drawer. Keep utensils, socks, and small accessories neatly sorted.",
    features: ["8 modular pieces", "Interlocking edges", "BPA-free plastic", "Easy to wipe clean"],
    specifications: { Pieces: "8", Material: "BPA-free PP", Fit: "Standard drawers", Color: "Clear/White" },
    price: 22.99,
    rating: 4.5,
    reviews: 98,
    stock: 160,
    newArrival: true,
    sku: "LSA-HM-003",
  },
  {
    id: "p4",
    slug: "folding-side-table",
    name: "Compact Folding Side Table",
    category: "Home",
    categorySlug: "home",
    images: ["/products/folding-side-table-1.jpg", "/products/folding-side-table-2.jpg"],
    description:
      "Lightweight folding side table for living rooms, balconies, and dorms. Sets up in seconds and folds flat for easy storage.",
    features: ["Folds flat", "No-tool setup", "Spill-resistant top", "Carry handle"],
    specifications: { Height: "20 in", Top: "15 x 15 in", Weight: "4.2 lb", Color: "Oak / Black" },
    price: 34.99,
    salePrice: 29.99,
    rating: 4.6,
    reviews: 211,
    stock: 75,
    badge: "Sale",
    featured: true,
    bestseller: true,
    sku: "LSA-HM-004",
  },
  {
    id: "p5",
    slug: "motion-night-light",
    name: "Motion Sensor Night Light",
    category: "Home",
    categorySlug: "home",
    images: ["/products/motion-night-light-1.jpg", "/products/motion-night-light-2.jpg"],
    description:
      "Plug-in night light with soft glow and automatic motion activation. Ideal for hallways, kids' rooms, and overnight bathroom trips.",
    features: ["Auto on/off sensor", "Soft ambient glow", "Energy-efficient LED", "Dusk-to-dawn mode"],
    specifications: { Power: "Plug-in", Modes: "On / Auto / Off", 'Color Temp': "2700K", Color: "White" },
    price: 14.99,
    rating: 4.8,
    reviews: 320,
    stock: 200,
    bestseller: true,
    sku: "LSA-HM-005",
  },
  {
    id: "p6",
    slug: "kitchen-scale-pro",
    name: "Digital Kitchen Scale",
    category: "Kitchen",
    categorySlug: "kitchen",
    images: ["/products/kitchen-scale-pro-1.jpg", "/products/kitchen-scale-pro-2.jpg"],
    description:
      "Precise digital kitchen scale with tare function and multiple units. Perfect for baking, meal prep, and portion control.",
    features: ["0.1 oz precision", "Tare function", "g / oz / ml / lb", "Backlit display"],
    specifications: { Capacity: "11 lb / 5 kg", Power: "2× AAA", Platform: "Tempered glass", Color: "White" },
    price: 19.99,
    salePrice: 15.99,
    rating: 4.7,
    reviews: 267,
    stock: 130,
    badge: "Sale",
    featured: true,
    newArrival: true,
    sku: "LSA-KT-001",
  },
  {
    id: "p7",
    slug: "milk-frother",
    name: "Electric Milk Frother",
    category: "Kitchen",
    categorySlug: "kitchen",
    images: ["/products/milk-frother-1.jpg", "/products/milk-frother-2.jpg"],
    description:
      "Handheld electric frother that creates café-style foam for lattes, matcha, and hot chocolate in seconds.",
    features: ["One-touch frothing", "Stainless whisk", "USB rechargeable", "Quiet motor"],
    specifications: { Power: "USB-C", Runtime: "Up to 20 drinks", Material: "ABS + stainless", Color: "Matte Black" },
    price: 16.99,
    rating: 4.5,
    reviews: 154,
    stock: 110,
    featured: true,
    sku: "LSA-KT-002",
  },
  {
    id: "p8",
    slug: "spice-carousel",
    name: "Rotating Spice Rack Carousel",
    category: "Kitchen",
    categorySlug: "kitchen",
    images: ["/products/spice-carousel-1.jpg", "/products/spice-carousel-2.jpg"],
    description:
      "360° rotating spice carousel with labeled jars. Keep seasonings visible and within reach on any countertop.",
    features: ["16 glass jars included", "Smooth 360° spin", "Labels + funnel", "Non-slip base"],
    specifications: { Jars: "16 × 4 oz", Material: "Steel + glass", Diameter: "11 in", Color: "Chrome" },
    price: 32.99,
    rating: 4.6,
    reviews: 188,
    stock: 85,
    bestseller: true,
    sku: "LSA-KT-003",
  },
  {
    id: "p9",
    slug: "silicone-storage-set",
    name: "Silicone Food Storage Set",
    category: "Kitchen",
    categorySlug: "kitchen",
    images: ["/products/silicone-storage-set-1.jpg", "/products/silicone-storage-set-2.jpg"],
    description:
      "Collapsible silicone containers with airtight lids. Microwave, freezer, and dishwasher safe for flexible leftover storage.",
    features: ["Set of 4 sizes", "Collapses flat", "Airtight lids", "Microwave & freezer safe"],
    specifications: { Sizes: "8–40 oz", Material: "Food-grade silicone", Lids: "BPA-free", Color: "Multi" },
    price: 27.99,
    salePrice: 22.99,
    rating: 4.7,
    reviews: 203,
    stock: 95,
    badge: "Sale",
    newArrival: true,
    sku: "LSA-KT-004",
  },
  {
    id: "p10",
    slug: "auto-soap-dispenser",
    name: "Automatic Soap Dispenser",
    category: "Bathroom",
    categorySlug: "bathroom",
    images: ["/products/auto-soap-dispenser-1.jpg", "/products/auto-soap-dispenser-2.jpg"],
    description:
      "Touchless soap dispenser with adjustable volume and waterproof design. Hygienic for kitchens and bathrooms.",
    features: ["Infrared sensor", "Adjustable dose", "IPX4 waterproof", "USB rechargeable"],
    specifications: { Capacity: "12 oz", Power: "USB-C", Modes: "3 volume levels", Color: "White" },
    price: 28.99,
    rating: 4.6,
    reviews: 176,
    stock: 100,
    featured: true,
    newArrival: true,
    sku: "LSA-BA-001",
  },
  {
    id: "p11",
    slug: "vanity-cosmetic-tray",
    name: "Bathroom Cosmetic Organizer",
    category: "Bathroom",
    categorySlug: "bathroom",
    images: ["/products/vanity-cosmetic-tray-1.jpg", "/products/vanity-cosmetic-tray-2.jpg"],
    description:
      "Multi-tier vanity organizer with clear drawers for makeup, skincare, and bathroom toiletries.",
    features: ["3 drawers + top tray", "Clear acrylic", "Non-slip feet", "Compact footprint"],
    specifications: { Dimensions: "9 × 6 × 12 in", Material: "Acrylic", Drawers: "3", Color: "Clear" },
    price: 24.99,
    rating: 4.5,
    reviews: 121,
    stock: 88,
    sku: "LSA-BA-002",
  },
  {
    id: "p12",
    slug: "usbc-hub-7port",
    name: "7-Port USB-C Charging Hub",
    category: "Electronics",
    categorySlug: "electronics",
    images: ["/products/usbc-hub-7port-1.jpg", "/products/usbc-hub-7port-2.jpg"],
    description:
      "Desktop charging hub with mixed USB-C and USB-A ports. Charge phones, tablets, and accessories from one tidy station.",
    features: ["7 total ports", "60W shared output", "Smart current detection", "Compact desk footprint"],
    specifications: { Ports: "4× USB-C + 3× USB-A", Power: "60W total", Cable: "1.5 m", Color: "White" },
    price: 39.99,
    salePrice: 32.99,
    rating: 4.7,
    reviews: 244,
    stock: 70,
    badge: "Sale",
    featured: true,
    bestseller: true,
    sku: "LSA-EL-001",
  },
  {
    id: "p13",
    slug: "mini-power-station",
    name: "Portable Mini Power Station",
    category: "Electronics",
    categorySlug: "electronics",
    images: ["/products/mini-power-station-1.jpg", "/products/mini-power-station-2.jpg"],
    description:
      "Compact power station for camping, travel, and emergency backup. Multiple outputs keep devices charged on the go.",
    features: ["200Wh capacity", "AC + USB-C PD", "LED status display", "Quiet fan cooling"],
    specifications: { Capacity: "200Wh", Outputs: "AC / USB-C / USB-A", Weight: "4.8 lb", Color: "Gray" },
    price: 149.99,
    salePrice: 129.99,
    rating: 4.8,
    reviews: 97,
    stock: 40,
    badge: "Sale",
    featured: true,
    newArrival: true,
    sku: "LSA-EL-002",
  },
  {
    id: "p14",
    slug: "smart-plug-duo",
    name: "Smart Wi-Fi Plug Duo",
    category: "Electronics",
    categorySlug: "electronics",
    images: ["/products/smart-plug-duo-1.jpg", "/products/smart-plug-duo-2.jpg"],
    description:
      "Two-pack Wi-Fi smart plugs compatible with major voice assistants. Schedule lights and appliances from your phone.",
    features: ["2-pack", "App & voice control", "Energy monitoring", "No hub required"],
    specifications: { Rating: "15A / 1800W", Connectivity: "2.4GHz Wi-Fi", Pack: "2 plugs", Color: "White" },
    price: 22.99,
    rating: 4.6,
    reviews: 312,
    stock: 150,
    bestseller: true,
    sku: "LSA-EL-003",
  },
  {
    id: "p15",
    slug: "cable-clip-kit",
    name: "Cable Management System",
    category: "Electronics",
    categorySlug: "electronics",
    images: ["/products/cable-clip-kit-1.jpg", "/products/cable-clip-kit-2.jpg"],
    description:
      "Complete cable management kit with clips, sleeves, and under-desk trays to declutter desks and entertainment setups.",
    features: ["50+ piece kit", "Adhesive clips", "Cord sleeves", "Under-desk tray"],
    specifications: { Pieces: "52", Mount: "Adhesive + screw", Fit: "Desks & walls", Color: "Black/Gray" },
    price: 18.99,
    rating: 4.5,
    reviews: 167,
    stock: 125,
    newArrival: true,
    sku: "LSA-EL-004",
  },
  {
    id: "p16",
    slug: "laptop-stand-aluminum",
    name: "Portable Aluminum Laptop Stand",
    category: "Office",
    categorySlug: "office",
    images: ["/products/laptop-stand-aluminum-1.jpg", "/products/laptop-stand-aluminum-2.jpg"],
    description:
      "Folding aluminum laptop stand that raises screens to eye level. Improves posture and frees desk space for a keyboard.",
    features: ["Adjustable height", "Folds flat", "Ventilated design", "Fits 10–17 in laptops"],
    specifications: { Material: "Aluminum alloy", Weight: "1.1 lb", 'Max Load': "22 lb", Color: "Silver" },
    price: 36.99,
    salePrice: 29.99,
    rating: 4.8,
    reviews: 289,
    stock: 80,
    badge: "Sale",
    featured: true,
    bestseller: true,
    sku: "LSA-OF-001",
  },
  {
    id: "p17",
    slug: "desk-mat-extended",
    name: "Extended Desk Mat",
    category: "Office",
    categorySlug: "office",
    images: ["/products/desk-mat-extended-1.jpg", "/products/desk-mat-extended-2.jpg"],
    description:
      "XXL desk mat with smooth stitching and non-slip base. Protects desks while giving mice and keyboards a consistent surface.",
    features: ["36 × 17 in coverage", "Waterproof top", "Non-slip rubber base", "Stitched edges"],
    specifications: { Size: "36 × 17 in", Thickness: "3 mm", Material: "Cloth + rubber", Color: "Slate" },
    price: 21.99,
    rating: 4.7,
    reviews: 198,
    stock: 110,
    featured: true,
    sku: "LSA-OF-002",
  },
  {
    id: "p18",
    slug: "document-tray-stack",
    name: "Stackable Document Trays",
    category: "Office",
    categorySlug: "office",
    images: ["/products/document-tray-stack-1.jpg", "/products/document-tray-stack-2.jpg"],
    description:
      "Three-tier stackable document trays for inbox, outbox, and active files. Keep paperwork sorted without cluttering the desk.",
    features: ["3 stackable trays", "Letter/A4 size", "Side access", "Durable mesh"],
    specifications: { Trays: "3", Fit: "Letter / A4", Material: "Metal mesh", Color: "Black" },
    price: 19.99,
    rating: 4.4,
    reviews: 86,
    stock: 95,
    sku: "LSA-OF-003",
  },
  {
    id: "p19",
    slug: "camping-lantern-led",
    name: "Rechargeable Camping Lantern",
    category: "Outdoor",
    categorySlug: "outdoor",
    images: ["/products/camping-lantern-led-1.jpg", "/products/camping-lantern-led-2.jpg"],
    description:
      "Bright rechargeable lantern with hanging hook and multiple light modes for camping, power outages, and backyard nights.",
    features: ["1000 lumen max", "USB-C rechargeable", "Hanging hook", "SOS flash mode"],
    specifications: { Lumens: "100–1000", Battery: "4000mAh", Runtime: "6–40 hrs", Color: "Forest Green" },
    price: 29.99,
    rating: 4.7,
    reviews: 154,
    stock: 70,
    featured: true,
    newArrival: true,
    sku: "LSA-OD-001",
  },
  {
    id: "p20",
    slug: "picnic-table-fold",
    name: "Folding Picnic Table",
    category: "Outdoor",
    categorySlug: "outdoor",
    images: ["/products/picnic-table-fold-1.jpg", "/products/picnic-table-fold-2.jpg"],
    description:
      "Portable folding picnic table with attached benches. Ideal for parks, camping, and backyard gatherings.",
    features: ["Seats 4", "Folds into suitcase", "Carry handle", "Weather-resistant top"],
    specifications: { Seats: "4", Unfolded: "34 × 27 × 26 in", Weight: "18 lb", Color: "Gray" },
    price: 69.99,
    salePrice: 54.99,
    rating: 4.5,
    reviews: 112,
    stock: 45,
    badge: "Sale",
    bestseller: true,
    sku: "LSA-OD-002",
  },
  {
    id: "p21",
    slug: "makeup-tower",
    name: "Acrylic Makeup Organizer Tower",
    category: "Beauty",
    categorySlug: "beauty",
    images: ["/products/makeup-tower-1.jpg", "/products/makeup-tower-2.jpg"],
    description:
      "Clear acrylic makeup tower with drawers and brush holders. Display products neatly on any vanity.",
    features: ["6 drawers", "Brush slots", "Crystal-clear acrylic", "Dust-resistant lids"],
    specifications: { Dimensions: "10 × 7 × 14 in", Material: "Acrylic", Drawers: "6", Color: "Clear" },
    price: 34.99,
    rating: 4.6,
    reviews: 173,
    stock: 65,
    featured: true,
    newArrival: true,
    sku: "LSA-BT-001",
  },
  {
    id: "p22",
    slug: "vanity-mirror-led",
    name: "LED Vanity Mirror",
    category: "Beauty",
    categorySlug: "beauty",
    images: ["/products/vanity-mirror-led-1.jpg", "/products/vanity-mirror-led-2.jpg"],
    description:
      "Lighted vanity mirror with adjustable brightness and dual-sided magnification for detailed makeup application.",
    features: ["Dimmable LED ring", "1× / 10× sides", "Touch controls", "USB powered"],
    specifications: { Diameter: "8 in", Magnification: "1× & 10×", Power: "USB", Color: "Rose Gold" },
    price: 42.99,
    salePrice: 34.99,
    rating: 4.8,
    reviews: 228,
    stock: 55,
    badge: "Sale",
    featured: true,
    bestseller: true,
    sku: "LSA-BT-002",
  },
  {
    id: "p23",
    slug: "magnetic-tiles-set",
    name: "Magnetic Learning Tile Set",
    category: "Toys",
    categorySlug: "toys",
    images: ["/products/magnetic-tiles-set-1.jpg", "/products/magnetic-tiles-set-2.jpg"],
    description:
      "Colorful magnetic building tiles that encourage STEM learning through open-ended 3D construction play.",
    features: ["60-piece set", "Strong magnets", "Idea booklet", "Ages 3+"],
    specifications: { Pieces: "60", Ages: "3+", Material: "ABS + magnets", Storage: "Carry bag" },
    price: 39.99,
    rating: 4.9,
    reviews: 341,
    stock: 90,
    featured: true,
    bestseller: true,
    newArrival: true,
    sku: "LSA-TY-001",
  },
  {
    id: "p24",
    slug: "pet-travel-bowls",
    name: "Collapsible Pet Travel Bowls",
    category: "Pet",
    categorySlug: "pet",
    images: ["/products/pet-travel-bowls-1.jpg", "/products/pet-travel-bowls-2.jpg"],
    description:
      "Set of two silicone collapsible bowls with carabiners for walks, travel, and park days with your pet.",
    features: ["2 bowls included", "Collapses flat", "Carabiner clips", "Food-grade silicone"],
    specifications: { Capacity: "12 oz each", Material: "Silicone", Pack: "2", Color: "Teal / Coral" },
    price: 14.99,
    rating: 4.6,
    reviews: 134,
    stock: 140,
    newArrival: true,
    sku: "LSA-PT-001",
  },

  // —— REUSED (~20%) — non-overused staples ——
  {
    id: "p25",
    slug: "shower-caddy",
    name: "Shower Caddy Organizer",
    category: "Bathroom",
    categorySlug: "bathroom",
    images: ["/products/shower-caddy-1.jpg", "/products/shower-caddy-2.jpg"],
    description:
      "Rust-resistant shower caddy with strong suction cups and drainage holes. Keep shampoo, soap, and razors neatly organized.",
    features: ["Strong suction mounts", "Rust-resistant", "Drainage holes", "Tool-free install"],
    specifications: { Shelves: "3", Material: "Stainless + plastic", Mount: "Suction", Color: "Chrome" },
    price: 24.99,
    rating: 4.5,
    reviews: 198,
    stock: 100,
    bestseller: true,
    sku: "LSA-BA-003",
  },
  {
    id: "p26",
    slug: "resistance-bands",
    name: "Resistance Bands Set",
    category: "Sports",
    categorySlug: "sports",
    images: ["/products/resistance-bands-1.jpg", "/products/resistance-bands-2.jpg"],
    description:
      "Five-level resistance band set with handles, door anchor, and carry bag for home workouts and travel training.",
    features: ["5 resistance levels", "Foam handles", "Door anchor", "Carry bag included"],
    specifications: { Levels: "5", 'Max Resistance': "100 lb", Material: "Latex", Accessories: "Handles + anchor" },
    price: 29.99,
    salePrice: 24.99,
    rating: 4.7,
    reviews: 412,
    stock: 120,
    badge: "Sale",
    featured: true,
    bestseller: true,
    sku: "LSA-SP-001",
  },
  {
    id: "p27",
    slug: "pet-food-container",
    name: "Airtight Pet Food Container",
    category: "Pet",
    categorySlug: "pet",
    images: ["/products/pet-food-container-1.jpg", "/products/pet-food-container-2.jpg"],
    description:
      "Airtight pet food storage container with measuring scoop. Keeps kibble fresh and portioning simple.",
    features: ["Airtight seal", "Measuring scoop", "Clear body", "Stackable design"],
    specifications: { Capacity: "15 lb", Material: "BPA-free plastic", Seal: "Locking lid", Color: "Clear/Gray" },
    price: 27.99,
    rating: 4.6,
    reviews: 221,
    stock: 85,
    sku: "LSA-PT-002",
  },
  {
    id: "p28",
    slug: "baby-blanket",
    name: "Soft Plush Baby Blanket",
    category: "Baby",
    categorySlug: "baby",
    images: ["/products/baby-blanket-1.jpg", "/products/baby-blanket-2.jpg"],
    description:
      "Ultra-soft plush baby blanket for naps, strollers, and nursery comfort. Gentle on sensitive skin.",
    features: ["Hypoallergenic plush", "Machine washable", "Generous size", "Gift-ready packaging"],
    specifications: { Size: "30 × 40 in", Material: "Polyester plush", Care: "Machine wash", Color: "Cloud Gray" },
    price: 22.99,
    rating: 4.8,
    reviews: 267,
    stock: 95,
    featured: true,
    sku: "LSA-BB-001",
  },
  {
    id: "p29",
    slug: "foam-roller",
    name: "High-Density Foam Roller",
    category: "Health",
    categorySlug: "health",
    images: ["/products/foam-roller-1.jpg", "/products/foam-roller-2.jpg"],
    description:
      "Firm foam roller for muscle recovery, mobility work, and post-workout stretching at home or the gym.",
    features: ["High-density foam", "Textured surface", "Lightweight", "18-inch length"],
    specifications: { Length: "18 in", Diameter: "6 in", Density: "High", Color: "Blue" },
    price: 24.99,
    rating: 4.6,
    reviews: 189,
    stock: 100,
    sku: "LSA-HW-001",
  },
  {
    id: "p30",
    slug: "bath-towel-set",
    name: "Luxury Bath Towel Set",
    category: "Bathroom",
    categorySlug: "bathroom",
    images: ["/products/bath-towel-set-1.jpg", "/products/bath-towel-set-2.jpg"],
    description:
      "Plush cotton bath towel set with excellent absorbency and a soft hotel-like feel after every wash.",
    features: ["100% cotton", "High absorbency", "Set of 6 pieces", "Fade-resistant dyes"],
    specifications: { Pieces: "2 bath / 2 hand / 2 wash", GSM: "600", Material: "Cotton", Color: "Ocean Blue" },
    price: 49.99,
    salePrice: 39.99,
    rating: 4.7,
    reviews: 356,
    stock: 70,
    badge: "Sale",
    bestseller: true,
    sku: "LSA-BA-004",
  },
];

// Keep category productCount in sync
categories.forEach((category) => {
  category.productCount = products.filter((p) => p.categorySlug === category.slug).length;
});

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter((p) => p.categorySlug === categorySlug);
}

export function getProductsBySlugs(slugs: readonly string[]): Product[] {
  return slugs
    .map((slug) => products.find((p) => p.slug === slug))
    .filter((p): p is Product => p !== undefined);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getBestsellerProducts(): Product[] {
  return products.filter((p) => p.bestseller);
}

export function getNewArrivals(): Product[] {
  return products.filter((p) => p.newArrival);
}

export function getDealProducts(): Product[] {
  return products.filter((p) => p.salePrice);
}

export function searchProducts(query: string): Product[] {
  const q = query.toLowerCase().trim();
  if (!q) return products;
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q)
  );
}

export function getRelatedProducts(product: Product, limit = 8): Product[] {
  return products
    .filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id)
    .slice(0, limit);
}

export function getEffectivePrice(product: Product): number {
  return product.salePrice ?? product.price;
}
