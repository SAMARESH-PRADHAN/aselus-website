export type SeoFaq = {
  question: string;
  answer: string;
};

export type SeoPageData = {
  slug: string;
  title: string;
  description: string;
  h1: string;
  eyebrow: string;
  intro: string;
  bodyParagraphs: string[];
  highlights: string[];
  categoryIds: string[];
  faqs: SeoFaq[];
  relatedSlugs: string[];
};

export const SITE_URL = "https://www.aselus.in";
export const DEFAULT_SHARE_IMAGE = `${SITE_URL}/images/aselus-apparel-editorial.webp`;

export const seoPages: SeoPageData[] = [
  {
    slug: "corporate-uniform-manufacturer-odisha",
    title: "Corporate Uniform Manufacturer in Odisha | Aselus",
    description:
      "Aselus Enterprise manufactures tailored corporate uniforms, office shirts, trousers, and blazers in Bhubaneswar, Odisha for teams of all sizes.",
    h1: "Corporate Uniform Manufacturer in Odisha",
    eyebrow: "Corporate Apparel · Bhubaneswar, Odisha",
    intro:
      "Aselus Enterprise Pvt. Ltd. is a corporate uniform manufacturer in Odisha based in Pokhariput, Bhubaneswar, creating tailored office wear that reflects your organization's identity.",
    bodyParagraphs: [
      "Consistent workplace attire helps teams look unified whether they are greeting clients at reception, attending board meetings, or working on the floor. At our Bhubaneswar facility, we manufacture formal shirts, tailored trousers, structured blazers, and branded polo shirts suited to daily office routines.",
      "Every organization has different functional needs. Front-office staff may need crisp, breathable cotton-blend shirts, while field executives often prefer easy-care fabrics that hold their shape through long travel days. We work with your team to select appropriate fabric weights, collar styles, and color palettes.",
      "Branding is integrated cleanly through embroidery or print—whether you need a subtle chest logo on a blazer, a monogrammed pocket on a formal shirt, or colour-matched piping. From small teams to large multi-department rollouts across Odisha, we maintain consistent sizing and stitching across every batch.",
    ],
    highlights: [
      "Formal shirts, tailored trousers, and structured blazers",
      "Custom logo embroidery and colour-matched trims",
      "Consistent sizing across departments and repeat orders",
      "Manufactured in Bhubaneswar for businesses across Odisha",
    ],
    categoryIds: ["corporate", "tshirts"],
    faqs: [
      {
        question: "What corporate uniform items do you manufacture in Odisha?",
        answer:
          "We manufacture formal office shirts, tailored trousers, blazers, waistcoats, and branded polo T-shirts for corporate teams, banks, and institutions.",
      },
      {
        question: "Can we add our company logo to corporate uniforms?",
        answer:
          "Yes. We offer custom embroidery and printing for company logos, department names, and brand colours on shirts, blazers, and polos.",
      },
      {
        question: "Do you handle both small office teams and large corporate orders?",
        answer:
          "Yes. We support small-batch requirements for growing offices as well as bulk corporate uniform orders across Bhubaneswar and Odisha.",
      },
    ],
    relatedSlugs: [
      "t-shirt-manufacturer-odisha",
      "bulk-uniform-supplier-odisha",
      "custom-clothing-manufacturer-odisha",
    ],
  },
  {
    slug: "hospital-uniform-manufacturer-odisha",
    title: "Hospital Uniform Manufacturer in Odisha | Aselus",
    description:
      "Aselus Enterprise is a hospital uniform manufacturer in Odisha producing medical scrub suits, lab coats, and nursing aprons in Bhubaneswar.",
    h1: "Hospital Uniform Manufacturer in Odisha",
    eyebrow: "Healthcare Apparel · Bhubaneswar, Odisha",
    intro:
      "Aselus Enterprise Pvt. Ltd. serves clinics, diagnostic centres, and hospitals as a dedicated hospital uniform manufacturer in Odisha, operating from Bhubaneswar.",
    bodyParagraphs: [
      "Healthcare professionals spend long shifts on their feet, so medical apparel must balance hygiene, comfort, and ease of movement. We manufacture scrub suits, doctor lab coats, nursing uniforms, and medical aprons designed for practical clinical use.",
      "Our healthcare garments use breathable, easy-wash fabrics that withstand frequent laundering without losing colour or shape. Thoughtful details such as reinforced pockets for instruments, comfortable necklines, and colour-coded sets help hospitals distinguish departments clearly.",
      "Whether you are outfitting a single dental clinic in Bhubaneswar or standardizing uniforms across a multi-specialty hospital in Odisha, we tailor sizing, fabric choices, and hospital logo embroidery to your specifications.",
    ],
    highlights: [
      "Scrub suits, doctor coats, and nursing aprons",
      "Breathable, easy-launder fabrics for long shifts",
      "Department-wise colour coding and custom hospital embroidery",
      "Direct manufacturing support from Bhubaneswar, Odisha",
    ],
    categoryIds: ["medical", "corporate"],
    faqs: [
      {
        question: "What types of hospital uniforms does Aselus manufacture?",
        answer:
          "We manufacture medical scrub suits, lab coats, nursing uniforms, patient gowns, and protective aprons for healthcare facilities.",
      },
      {
        question: "Can hospital uniforms be colour-coded by department?",
        answer:
          "Yes. You can choose distinct fabric colours and trims for doctors, nurses, technicians, and support staff, along with embroidered hospital logos.",
      },
      {
        question: "Are your medical uniforms suitable for frequent washing?",
        answer:
          "Yes. We select durable, breathable fabrics suited to regular institutional laundering.",
      },
    ],
    relatedSlugs: [
      "corporate-uniform-manufacturer-odisha",
      "bulk-uniform-supplier-odisha",
      "custom-clothing-manufacturer-odisha",
    ],
  },
  {
    slug: "industrial-uniform-manufacturer-odisha",
    title: "Industrial Uniform Manufacturer in Odisha | Aselus",
    description:
      "Durable workwear from an industrial uniform manufacturer in Odisha. Aselus makes safety jackets, coveralls, and factory uniforms in Bhubaneswar.",
    h1: "Industrial Uniform Manufacturer in Odisha",
    eyebrow: "Industrial Workwear · Bhubaneswar, Odisha",
    intro:
      "Aselus Enterprise Pvt. Ltd. is an industrial uniform manufacturer in Odisha, producing durable workwear, coveralls, and high-visibility safety jackets in Bhubaneswar.",
    bodyParagraphs: [
      "Industrial sites, manufacturing plants, and logistics hubs require workwear that protects staff and holds up under demanding conditions. We manufacture heavy-duty work shirts, cargo trousers, boiler suits, and reflective safety vests tailored to your site's operational needs.",
      "Reinforced stitching at stress points, practical utility pockets, and high-visibility reflective strips are built into our industrial garments. We also offer fabric options suited to Odisha's climate so workers remain comfortable during long shifts.",
      "From plant operators and maintenance crews to warehouse teams, we help industrial organizations across Odisha standardize their workforce attire with clear company branding and dependable sizing.",
    ],
    highlights: [
      "Coveralls, work shirts, cargo trousers, and safety jackets",
      "Reinforced seams and high-visibility reflective tape options",
      "Company logo printing or embroidery on workwear",
      "Supplying factories, plants, and warehouses across Odisha",
    ],
    categoryIds: ["industrial", "security"],
    faqs: [
      {
        question: "What industrial workwear products do you make?",
        answer:
          "We manufacture industrial coveralls, work shirts, durable trousers, and high-visibility safety jackets and vests.",
      },
      {
        question: "Can you add reflective strips and company branding?",
        answer:
          "Yes. We can include reflective tape placements and your company logo via embroidery or durable print.",
      },
      {
        question: "Do you supply industrial uniforms outside Bhubaneswar?",
        answer:
          "Yes. While our unit is in Bhubaneswar, we supply industrial uniforms to plants and sites across Odisha.",
      },
    ],
    relatedSlugs: [
      "security-uniform-manufacturer-odisha",
      "bulk-uniform-supplier-odisha",
      "corporate-uniform-manufacturer-odisha",
    ],
  },
  {
    slug: "hotel-uniform-manufacturer-odisha",
    title: "Hotel Uniform Manufacturer in Odisha | Aselus",
    description:
      "Aselus Enterprise is a hotel uniform manufacturer in Odisha crafting chef coats, housekeeping wear, and front-desk uniforms in Bhubaneswar.",
    h1: "Hotel Uniform Manufacturer in Odisha",
    eyebrow: "Hospitality Apparel · Bhubaneswar, Odisha",
    intro:
      "Aselus Enterprise Pvt. Ltd. is a hotel uniform manufacturer in Odisha, designing smart hospitality attire for hotels, resorts, restaurants, and catering teams.",
    bodyParagraphs: [
      "In hospitality, every guest interaction shapes your brand's impression. We manufacture front-office blazers and shirts, restaurant service waistcoats, chef coats, kitchen aprons, and housekeeping uniforms that keep your staff looking polished.",
      "Kitchen and housekeeping teams need stain-resistant, breathable fabrics that allow free movement, while front-desk and banquet staff benefit from crisp tailoring. We coordinate fabric tones, buttons, and embroidered crests so every department looks cohesive.",
      "Based in Bhubaneswar, we work closely with hospitality properties across Odisha to deliver consistent fits and reliable replenishment as teams grow.",
    ],
    highlights: [
      "Chef coats, kitchen aprons, and service waistcoats",
      "Front-desk formal wear and housekeeping uniforms",
      "Stain-resistant, breathable hospitality fabrics",
      "Custom property crest embroidery and colour coordination",
    ],
    categoryIds: ["hotel", "corporate"],
    faqs: [
      {
        question: "Which hospitality roles do your hotel uniforms cover?",
        answer:
          "We manufacture uniforms for front-office reception, restaurant and banquet service, chefs and kitchen staff, and housekeeping teams.",
      },
      {
        question: "Can we match uniforms to our hotel's brand colours?",
        answer:
          "Yes. We customize fabric shades, piping, buttons, and embroidered hotel logos to match your property's visual identity.",
      },
      {
        question: "Do you supply restaurants and cafes as well as hotels?",
        answer:
          "Yes. We make aprons, chef coats, and branded T-shirts or shirts for cafes, restaurants, and catering businesses.",
      },
    ],
    relatedSlugs: [
      "corporate-uniform-manufacturer-odisha",
      "t-shirt-manufacturer-odisha",
      "bulk-uniform-supplier-odisha",
    ],
  },
  {
    slug: "security-uniform-manufacturer-odisha",
    title: "Security Uniform Manufacturer in Odisha | Aselus",
    description:
      "Aselus Enterprise is a security uniform manufacturer in Odisha producing crisp guard shirts, trousers, and duty wear in Bhubaneswar.",
    h1: "Security Uniform Manufacturer in Odisha",
    eyebrow: "Security & Guard Wear · Bhubaneswar, Odisha",
    intro:
      "Aselus Enterprise Pvt. Ltd. is a security uniform manufacturer in Odisha, producing crisp, authoritative guard uniforms in Bhubaneswar for agencies and institutions.",
    bodyParagraphs: [
      "Security personnel represent the first point of contact at corporate campuses, residential complexes, hospitals, and industrial gates. A well-tailored uniform projects discipline and makes guards easy to identify.",
      "We manufacture security shirts with epaulettes and twin chest pockets, durable matching trousers, and weather-appropriate outerwear. Our fabrics are chosen for colour fastness and comfort during long day and night shifts.",
      "Agencies can customize badge placements, shoulder tabs, and embroidered agency names so every guard on duty presents a consistent, professional appearance.",
    ],
    highlights: [
      "Security shirts with epaulettes and utility pockets",
      "Durable, colour-fast trousers for daily duty",
      "Custom agency patches, badges, and embroidery",
      "Built for security agencies and facility teams in Odisha",
    ],
    categoryIds: ["security", "industrial"],
    faqs: [
      {
        question: "What is included in your security uniform range?",
        answer:
          "We manufacture security guard shirts with epaulettes and flap pockets, matching trousers, and custom-branded outerwear.",
      },
      {
        question: "Can you add our security agency's logo or badge?",
        answer:
          "Yes. We provide custom embroidery and patch stitching for agency names, emblems, and role labels.",
      },
      {
        question: "Are the fabrics comfortable for Odisha's climate?",
        answer:
          "Yes. We offer breathable cotton-rich and poly-cotton blends suited to warm and humid conditions.",
      },
    ],
    relatedSlugs: [
      "industrial-uniform-manufacturer-odisha",
      "bulk-uniform-supplier-odisha",
      "corporate-uniform-manufacturer-odisha",
    ],
  },
  {
    slug: "school-uniform-manufacturer-odisha",
    title: "School Uniform Manufacturer in Odisha | Aselus",
    description:
      "Aselus Enterprise is a school uniform manufacturer in Odisha crafting durable school shirts, skirts, trousers, and house T-shirts in Bhubaneswar.",
    h1: "School Uniform Manufacturer in Odisha",
    eyebrow: "Institutional & School Wear · Bhubaneswar, Odisha",
    intro:
      "Aselus Enterprise Pvt. Ltd. is a school uniform manufacturer in Odisha, producing comfortable, durable school and college uniforms at our Bhubaneswar facility.",
    bodyParagraphs: [
      "School uniforms need to stay neat through active school days and frequent washing. We manufacture school shirts, skirts, pinafores, trousers, shorts, blazers, and house-colour sports T-shirts for schools and colleges.",
      "We pay close attention to soft, breathable fabrics that keep students comfortable in classrooms and on the playground, paired with strong seams that hold up over the academic year.",
      "Schools can customize crest embroidery, house colours, and pattern details. We support both full-school rollouts and regular seasonal restocking across Bhubaneswar and Odisha.",
    ],
    highlights: [
      "School shirts, trousers, skirts, blazers, and house T-shirts",
      "Soft, breathable fabrics built for active school days",
      "School crest embroidery and house-colour customization",
      "Reliable sizing across primary, secondary, and college students",
    ],
    categoryIds: ["school", "tshirts"],
    faqs: [
      {
        question: "What school uniform items do you manufacture?",
        answer:
          "We manufacture school shirts, trousers, shorts, skirts, pinafores, blazers, and house-colour sports T-shirts.",
      },
      {
        question: "Can you embroider our school crest on shirts and blazers?",
        answer:
          "Yes. We provide neat, durable embroidery for school crests and monograms.",
      },
      {
        question: "Do you supply uniforms for colleges and coaching institutes?",
        answer:
          "Yes. We manufacture uniforms and branded T-shirts for schools, colleges, and educational institutes across Odisha.",
      },
    ],
    relatedSlugs: [
      "t-shirt-manufacturer-odisha",
      "bulk-uniform-supplier-odisha",
      "custom-clothing-manufacturer-odisha",
    ],
  },
  {
    slug: "bulk-uniform-supplier-odisha",
    title: "Bulk Uniform Supplier in Odisha | Aselus Enterprise",
    description:
      "Aselus Enterprise is a bulk uniform supplier in Odisha delivering corporate, industrial, hospital, hotel, and school uniforms from Bhubaneswar.",
    h1: "Bulk Uniform Supplier in Odisha",
    eyebrow: "Bulk Manufacturing · Bhubaneswar, Odisha",
    intro:
      "Aselus Enterprise Pvt. Ltd. is a bulk uniform supplier in Odisha, manufacturing large-volume uniform orders in Bhubaneswar for businesses, factories, hospitals, and schools.",
    bodyParagraphs: [
      "Managing a large uniform rollout requires consistent fabric shades, accurate size grading, and dependable stitching across every piece. Our Bhubaneswar manufacturing setup is structured to handle multi-size bulk orders without compromising finish.",
      "We supply bulk uniforms across sectors—including corporate offices, industrial plants, healthcare networks, hospitality groups, security agencies, and educational institutions.",
      "Before bulk production, we align on fabric swatches, branding placement, and sizing charts so your team receives uniforms that fit properly and represent your organization consistently.",
    ],
    highlights: [
      "Multi-sector bulk uniform manufacturing under one roof",
      "Consistent fabric dye lots and size grading",
      "In-house branding via embroidery and printing",
      "Direct coordination from our Bhubaneswar, Odisha unit",
    ],
    categoryIds: ["corporate", "industrial", "medical", "hotel"],
    faqs: [
      {
        question: "Which industries do you supply bulk uniforms to?",
        answer:
          "We supply bulk uniforms to corporate offices, factories, hospitals, hotels, security agencies, and schools across Odisha.",
      },
      {
        question: "How do you maintain sizing consistency in bulk orders?",
        answer:
          "We use standardized size grading and confirm fabric and fit specifications before full production.",
      },
      {
        question: "Can we combine different uniform types in one bulk order?",
        answer:
          "Yes. Many organizations order shirts, trousers, safety jackets, and polo T-shirts together for different departments.",
      },
    ],
    relatedSlugs: [
      "corporate-uniform-manufacturer-odisha",
      "industrial-uniform-manufacturer-odisha",
      "hospital-uniform-manufacturer-odisha",
    ],
  },
  {
    slug: "t-shirt-manufacturer-odisha",
    title: "T-Shirt Manufacturer in Odisha | Aselus Enterprise",
    description:
      "Aselus Enterprise is a T-shirt manufacturer in Odisha making custom polo T-shirts, round-neck tees, and promotional apparel in Bhubaneswar.",
    h1: "T-Shirt Manufacturer in Odisha",
    eyebrow: "Custom T-Shirts · Bhubaneswar, Odisha",
    intro:
      "Aselus Enterprise Pvt. Ltd. is a T-shirt manufacturer in Odisha, producing custom polo T-shirts, round-neck tees, and event apparel in Bhubaneswar.",
    bodyParagraphs: [
      "Custom T-shirts are one of the most versatile ways to unite a team, promote a brand, or outfit an event. We manufacture combed cotton, poly-cotton, and dry-fit T-shirts in round-neck, V-neck, and collared polo styles.",
      "Whether you need smart embroidered polos for daily staff wear, breathable jerseys for sports days, or printed tees for corporate events and campaigns, we tailor fabric weight, collar tipping, and sleeve finishes to your brief.",
      "From small team batches to large promotional runs across Odisha, we ensure clean stitching, comfortable fits, and sharp logo reproduction.",
    ],
    highlights: [
      "Polo T-shirts, round-neck tees, and dry-fit options",
      "Screen printing, DTF, and custom logo embroidery",
      "Wide range of fabric weights and colour combinations",
      "Manufactured in Bhubaneswar for teams and brands across Odisha",
    ],
    categoryIds: ["tshirts", "corporate"],
    faqs: [
      {
        question: "What styles of T-shirts do you manufacture?",
        answer:
          "We manufacture collared polo T-shirts, round-neck T-shirts, V-neck tees, and sports/event jerseys.",
      },
      {
        question: "What branding methods are available for custom T-shirts?",
        answer:
          "We offer embroidery, screen printing, and DTF printing depending on your artwork and fabric choice.",
      },
      {
        question: "Do you make T-shirts for both corporate teams and events?",
        answer:
          "Yes. We manufacture daily-wear staff polos as well as promotional and event T-shirts.",
      },
    ],
    relatedSlugs: [
      "corporate-uniform-manufacturer-odisha",
      "custom-clothing-manufacturer-odisha",
      "bulk-uniform-supplier-odisha",
    ],
  },
  {
    slug: "custom-clothing-manufacturer-odisha",
    title: "Custom Clothing Manufacturer in Odisha | Aselus",
    description:
      "Aselus Enterprise is a custom clothing manufacturer in Odisha producing tailored garments, men's and women's wear, and uniforms in Bhubaneswar.",
    h1: "Custom Clothing Manufacturer in Odisha",
    eyebrow: "Custom Apparel · Bhubaneswar, Odisha",
    intro:
      "Aselus Enterprise Pvt. Ltd. is a custom clothing manufacturer in Odisha, creating made-to-order garments and branded apparel from our Bhubaneswar studio.",
    bodyParagraphs: [
      "Beyond standard uniforms, many businesses, boutiques, and institutions need garments built to their own patterns, fabrics, and branding. As a custom clothing manufacturer in Bhubaneswar, we produce men's readymade garments, formal shirts, T-shirts, women's kurtis, nightgowns, undergarments, and specialized workwear.",
      "Our process starts with your brief—covering fabric feel, silhouette, colourways, and labelling. We guide you through material selection and sample development so the finished garment matches your expectations.",
      "Whether you are launching a bespoke staff collection or sourcing custom-stitched apparel in Odisha, we combine attentive craftsmanship with practical production.",
    ],
    highlights: [
      "Men's shirts, T-shirts, women's kurtis, nightgowns, and undergarments",
      "Custom patterns, fabric sourcing, and colour matching",
      "Embroidery, printing, and custom woven labels",
      "Flexible support for small batches and large runs",
    ],
    categoryIds: ["corporate", "tshirts", "hotel"],
    faqs: [
      {
        question: "What types of custom clothing does Aselus manufacture?",
        answer:
          "We manufacture men's readymade garments, shirts, T-shirts, women's kurtis, nightgowns, undergarments, and customized uniforms.",
      },
      {
        question: "Can we provide our own design or garment sample?",
        answer:
          "Yes. You can share your design brief, reference sample, or measurements, and we will develop the garment accordingly.",
      },
      {
        question: "Do you offer custom branding and labelling?",
        answer:
          "Yes. We can add custom neck labels, tags, embroidery, and prints as required.",
      },
    ],
    relatedSlugs: [
      "private-label-clothing-manufacturer-india",
      "t-shirt-manufacturer-odisha",
      "corporate-uniform-manufacturer-odisha",
    ],
  },
  {
    slug: "private-label-clothing-manufacturer-india",
    title: "Private Label Clothing & OEM Garment Manufacturer India",
    description:
      "Aselus Enterprise is a private label clothing manufacturer and OEM garment manufacturer in India, producing custom apparel in Bhubaneswar, Odisha.",
    h1: "Private Label Clothing Manufacturer India & OEM Garment Manufacturer India",
    eyebrow: "Private Label & OEM · Bhubaneswar, India",
    intro:
      "Aselus Enterprise Pvt. Ltd. partners with apparel brands and businesses as a private label clothing manufacturer in India and OEM garment manufacturer in India, operating from Bhubaneswar, Odisha.",
    bodyParagraphs: [
      "Building an apparel label requires a manufacturing partner who respects your design language, fabric standards, and brand identity. From our facility in Bhubaneswar, we provide OEM garment manufacturing across men's readymade garments, shirts, T-shirts, women's kurtis, nightgowns, undergarments, and institutional uniforms.",
      "We support private label clients with pattern development, fabric and trim sourcing, custom neck labels, hang tags, and branded packaging. Every stage is aligned with your specifications so your collection looks and feels unmistakably yours.",
      "Whether you are an emerging Indian label testing a capsule line or an established retailer scaling core basics, we offer transparent communication and consistent quality control.",
    ],
    highlights: [
      "OEM garment manufacturing for men's, women's, and uniform lines",
      "Custom neck labels, woven tags, and branded packaging",
      "Pattern making, fabric sourcing, and sample development",
      "Direct manufacturing partnership from Bhubaneswar, India",
    ],
    categoryIds: ["corporate", "tshirts"],
    faqs: [
      {
        question: "What does your private label and OEM garment service include?",
        answer:
          "We handle fabric sourcing, cutting, stitching, custom neck labels, hang tags, and finishing according to your brand's specifications.",
      },
      {
        question: "Which garment categories can you manufacture under our brand?",
        answer:
          "We manufacture men's shirts, T-shirts, trousers, women's kurtis, nightgowns, undergarments, and workwear uniforms.",
      },
      {
        question: "Do you work with brands across India?",
        answer:
          "Yes. While our manufacturing unit is in Bhubaneswar, Odisha, we work with private label and OEM clients across India.",
      },
    ],
    relatedSlugs: [
      "custom-clothing-manufacturer-odisha",
      "t-shirt-manufacturer-odisha",
      "bulk-uniform-supplier-odisha",
    ],
  },
];

export const seoPagesBySlug = Object.fromEntries(
  seoPages.map((page) => [page.slug, page]),
) as Record<string, SeoPageData | undefined>;

export function getSeoPage(slug: string): SeoPageData {
  const page = seoPagesBySlug[slug];
  if (!page) {
    throw new Error(`Missing SEO page data for slug: ${slug}`);
  }
  return page;
}
