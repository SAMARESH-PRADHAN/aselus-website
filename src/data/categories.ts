export type ProductCategory = {
  id: string;
  name: string;
  description: string;
  subcategories: string[];
  image: string;
  imageAlt: string;
};

export const categories: ProductCategory[] = [
  {
    id: "medical",
    name: "Medical Uniform",
    description: "Professional apparel designed for healthcare environments.",
    subcategories: ["Scrub Suit", "Aprons"],
    image: "/images/aselus-medical-uniform.webp",
    imageAlt: "Blue medical scrubs and a white lab coat",
  },
  {
    id: "corporate",
    name: "Corporate",
    description: "Professional corporate wear designed around your organization's identity.",
    subcategories: ["Shirt", "Trouser", "Blazer"],
    image: "/images/aselus-apparel-editorial.webp",
    imageAlt: "Tailored blazer and polo apparel from the Aselus collection",
  },
  {
    id: "hotel",
    name: "Hotel Uniform",
    description: "Complete hospitality apparel for professional hotel and restaurant teams.",
    subcategories: ["Aprons", "Shirt", "Trouser", "Blazer", "Chef Coat", "Waistcoat"],
    image: "/images/aselus-hospitality-uniform.webp",
    imageAlt: "Chef coat, waistcoat and tailored hospitality uniforms",
  },
  {
    id: "industrial",
    name: "Industrial",
    description: "Durable workwear designed for industrial environments.",
    subcategories: ["Dungaree", "Shirt", "Trouser", "Safety Jacket"],
    image: "/images/aselus-apparel-editorial.webp",
    imageAlt: "Reflective safety jacket and workwear on display",
  },
  {
    id: "school",
    name: "School Uniform",
    description: "Coordinated schoolwear created for students and institutions.",
    subcategories: ["Shirt", "Trouser", "Skirt", "Tie & Belt", "Blazer"],
    image: "/images/aselus-school-uniform.webp",
    imageAlt: "Navy school blazers, a pleated skirt, white shirt and tie",
  },
  {
    id: "tshirt",
    name: "T-Shirt",
    description: "Custom T-shirts created around your style, design and brand.",
    subcategories: ["Round Neck", "Polo"],
    image: "/images/aselus-customization-studio.webp",
    imageAlt: "Custom polo shirts with embroidery and fabric swatches",
  },
  {
    id: "security",
    name: "Security Guard Uniform",
    description: "Professional uniform solutions for security personnel.",
    subcategories: ["Shirt", "Pant"],
    image: "/images/aselus-security-uniform.webp",
    imageAlt: "Professional blue security shirt and navy trousers",
  },
];