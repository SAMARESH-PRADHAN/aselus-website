export type ProductCategory = {
  id: string;
  name: string;
  description: string;
   image: string;      // default category image
  imageAlt: string;
  subcategories: { name: string; image: string; imageAlt: string }[];
 
};

export const categories: ProductCategory[] = [
    {
    id: "medical",
    name: "Medical Uniform",
    description:
      "Professional apparel designed for healthcare environments.",
    image: "/images/hospitaluniform-all.avif",
    imageAlt: "Blue medical scrubs and a white lab coat",
    subcategories: [
      {
        name: "Scrub Suit",
        image: "/images/medicaluniform-scrubsuit.avif",
        imageAlt: "Medical scrub suit",
      },
      {
        name: "Aprons",
        image: "/images/medicaluniform-apron.avif",
        imageAlt: "Medical apron",
      },
    ],
  },

  {
    id: "corporate",
    name: "Corporate",
    description:
      "Professional corporate wear designed around your organization's identity.",
    image: "/images/corporateuniform-all.avif",
    subcategories: [
      {
        name: "Shirt",
        image: "/images/corporate-shirt.avif",
        imageAlt: "Corporate shirt",
      },
      {
        name: "Trouser",
        image: "/images/corporate-trouser.avif",
        imageAlt: "Corporate trouser",
      },
      {
        name: "Blazer",
        image: "/images/corporate-blazer.avif",
        imageAlt: "Corporate blazer",
      },
    ],
    imageAlt:
      "Tailored blazer and polo apparel from the Aselus collection",
  },

  {
    id: "hotel",
    name: "Hotel Uniform",
    description:
      "Complete hospitality apparel for professional hotel and restaurant teams.",
    subcategories: [
      {
        name: "Aprons",
        image: "/images/hotel-apron.avif",
        imageAlt: "Hotel apron uniform",
      },
      {
        name: "Shirt",
        image: "/images/hotel-shirt.avif",
        imageAlt: "Hotel uniform shirt",
      },
      {
        name: "Trouser",
        image: "/images/hotel-trouser.avif",
        imageAlt: "Hotel uniform trouser",
      },
      {
        name: "Blazer",
        image: "/images/hotel-blazer.avif",
        imageAlt: "Hotel uniform blazer",
      },
      {
        name: "Chef Coat",
        image: "/images/hotel-chefcoat.avif",
        imageAlt: "Hotel chef coat",
      },
      {
        name: "Waistcoat",
        image: "/images/hotel-wisecoat.avif",
        imageAlt: "Hotel waistcoat",
      },
    ],
    image: "/images/hoteluniform-all.avif",
    imageAlt:
      "Chef coat, waistcoat and tailored hospitality uniforms",
  },

  {
    id: "industrial",
    name: "Industrial",
    description:
      "Durable workwear designed for industrial environments.",
    subcategories: [
      {
        name: "Dungaree",
        image: "/images/industrial-dungree.avif",
        imageAlt: "Industrial dungaree workwear",
      },
      {
        name: "Shirt",
        image: "/images/industrial-shirt.avif",
        imageAlt: "Industrial work shirt",
      },
      {
        name: "Trouser",
        image: "/images/industrial-trouser.avif",
        imageAlt: "Industrial work trouser",
      },
      {
        name: "Safety Jacket",
        image: "/images/industrial-safteyjacket.avif",
        imageAlt: "Industrial safety jacket",
      },
    ],
    image: "/images/industrialuniform-all.avif",
    imageAlt:
      "Reflective safety jacket and workwear on display",
  },

  {
    id: "school",
    name: "School Uniform",
    description:
      "Coordinated schoolwear created for students and institutions.",
    subcategories: [
      {
        name: "Shirt",
        image: "/images/school-shirt.avif",
        imageAlt: "School uniform shirt",
      },
      {
        name: "Trouser",
        image: "/images/school-trouser.avif",
        imageAlt: "School uniform trouser",
      },
      {
        name: "Skirt",
        image: "/images/school-skirt.avif",
        imageAlt: "School uniform skirt",
      },
      {
        name: "Tie & Belt",
        image: "/images/school-belt.avif",
        imageAlt: "School tie and belt",
      },
      {
        name: "Blazer",
        image: "/images/school-blazer.avif",
        imageAlt: "School uniform blazer",
      },
    ],
    image: "/images/school-all.avif",
    imageAlt:
      "Navy school blazers, a pleated skirt, white shirt and tie",
  },

  {
    id: "tshirt",
    name: "T-Shirt",
    description:
      "Custom T-shirts created around your style, design and brand.",
    subcategories: [
      {
        name: "Round Neck",
        image: "/images/round-tshirt.avif",
        imageAlt: "Custom round neck T-shirt",
      },
      {
        name: "Polo",
        image: "/images/polo-tshirt.avif",
        imageAlt: "Custom polo T-shirt",
      },
    ],
    image: "/images/tshirt-all.avif",
    imageAlt:
      "Custom polo shirts with embroidery and fabric swatches",
  },

  {
    id: "security",
    name: "Security Guard Uniform",
    description:
      "Professional uniform solutions for security personnel.",
    subcategories: [
      {
        name: "Shirt",
        image: "/images/sequritygurd-shirt.avif",
        imageAlt: "Security guard uniform shirt",
      },
      {
        name: "Pant",
        image: "/images/sequritygurd-trouser.avif",
        imageAlt: "Security guard uniform pant",
      },
    ],
    image: "/images/sequritygurduniform-all.avif",
    imageAlt:
      "Professional blue security shirt and navy trousers",
  },
];