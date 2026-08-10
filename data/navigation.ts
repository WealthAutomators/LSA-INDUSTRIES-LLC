import { NavLink } from "@/types";
import { categories } from "./categories";

export const utilityLinks: NavLink[] = [
  { label: "Deals", href: "/shop?sale=true" },
  { label: "New Arrivals", href: "/new-arrivals" },
  { label: "Customer Support", href: "/contact" },
  { label: "Shipping & Returns", href: "/shipping" },
];

export const navigationLinks: NavLink[] = [
  { label: "Shop", href: "/shop" },
  { label: "Home", href: "/categories/home" },
  { label: "Electronics", href: "/categories/electronics" },
  { label: "Office", href: "/categories/office" },
  { label: "Kitchen", href: "/categories/kitchen" },
  { label: "Beauty", href: "/categories/beauty" },
  {
    label: "More",
    href: "/categories",
    children: categories
      .filter((c) => !["home", "electronics", "office", "kitchen", "beauty"].includes(c.slug))
      .map((c) => ({
        label: c.name,
        href: `/categories/${c.slug}`,
      })),
  },
];

export const footerLinks = {
  shop: [
    { label: "All Products", href: "/shop" },
    { label: "New Arrivals", href: "/new-arrivals" },
    { label: "Best Sellers", href: "/best-sellers" },
    { label: "Deals", href: "/shop?sale=true" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Contact Us", href: "/contact" },
    { label: "FAQs", href: "/faq" },
  ],
  customerCare: [
    { label: "Track Order", href: "/track-order" },
    { label: "Returns", href: "/returns" },
    { label: "Shipping Policy", href: "/shipping" },
    { label: "Support", href: "/contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms & Conditions", href: "/terms" },
    { label: "Refund Policy", href: "/refund" },
  ],
};

export const paymentMethods = [
  { name: "Visa", icon: "/payments/visa.svg" },
  { name: "Mastercard", icon: "/payments/mastercard.svg" },
  { name: "Amex", icon: "/payments/amex.svg" },
  { name: "PayPal", icon: "/payments/paypal.svg" },
  { name: "Apple Pay", icon: "/payments/apple-pay.svg" },
];
