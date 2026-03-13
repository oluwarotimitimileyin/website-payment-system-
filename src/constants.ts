/**
 * STORE CUSTOMIZATION CONSTANTS
 * Beginners: Edit these values to customize your store!
 */

export const STORE_CONFIG = {
  STORE_NAME: "Lumina Essentials",
  PRODUCT_NAME: "Lumina Smart Diffuser",
  PRODUCT_DESCRIPTION: "Experience the perfect blend of technology and tranquility. Our smart diffuser uses ultrasonic technology to fill your space with soothing scents while doubling as a premium ambient light.",
  PRICE_PER_UNIT: 49,
  CURRENCY: "USD",
  VARIANTS: ["Midnight Black", "Pure White", "Soft Sand"],
  DEFAULT_COUNTRY: "United States",
  
  // Supabase Configuration
  SUPABASE_URL: "https://akaeftscgdpudntempwf.supabase.co",
  SUPABASE_PUBLISHABLE_KEY: "sb_publishable__3PBwkxtqsiX_CuTNTAhbw_PpRZmMWb",

  // Admin Configuration
  ADMIN_USERNAME: "admin",
  ADMIN_PASSWORD: "password123", // In a real app, use Supabase Auth
  DASHBOARD_NAME: "COD Admin Panel",
};

export const BENEFITS = [
  {
    title: "Premium Quality",
    description: "Crafted with high-grade materials designed to last and complement any decor.",
    icon: "ShieldCheck",
  },
  {
    title: "Smart Control",
    description: "Adjust intensity and lighting directly from your smartphone or touch panel.",
    icon: "Smartphone",
  },
  {
    title: "Eco-Friendly",
    description: "BPA-free materials and energy-efficient operation for a greener home.",
    icon: "Leaf",
  },
];

export const FAQ = [
  {
    question: "How does Cash on Delivery work?",
    answer: "You place your order online today, and you only pay the delivery person in cash when the product arrives at your doorstep.",
  },
  {
    question: "What is the shipping time?",
    answer: "Most orders are delivered within 3-5 business days depending on your location.",
  },
  {
    question: "Is there a warranty?",
    answer: "Yes! Every Lumina product comes with a 1-year limited warranty against manufacturing defects.",
  },
];
