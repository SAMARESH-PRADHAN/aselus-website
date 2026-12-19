import { Link } from "@tanstack/react-router";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Building2,
  Check,
  ChevronLeft,
  ChevronRight,
  Factory,
  GraduationCap,
  HeartHandshake,
  Layers3,
  ShieldCheck,
  Shirt,
  Sparkles,
  Stethoscope,
  Utensils,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { company } from "@/config/company";
import { categories } from "@/data/categories";

const craftChapters = [
  {
    step: "01",
    tagline: "On the Exhibition Floor",
    title: "When Aselus Products Took the Stage at a Trade Exhibition",
    narrative:
      "We carried our uniforms, safety wear and custom apparel to the exhibition floor and showed them live to business owners, hotel managers and industry delegates. People touched the fabric, checked the stitching and asked about their own needs. For us, that is the best proof of our work: real people seeing real quality.",
    icon: Award,
    metrics: "Live product display • Direct client meetings • Fabric & finish demo",
    highlight: "Seen by industry delegates",
    actionText: "See Event Photos",
    actionHref: "#gallery",
    image: "/images/aselus-product-exhibition.jpg",
    imageAlt:
      "Subhadra Behera and the Aselus team showing custom uniforms and apparel to delegates at a trade exhibition",
  },
  {
    step: "02",
    tagline: "Uniforms for Every Industry",
    title: "One Partner for Hospitals, Hotels, Schools and Factories",
    narrative:
      "Every workplace is different, so every uniform should be different too. We make scrubs for medical teams, chef wear and blazers for hotels, blazers and ties for schools, duty shirts for security staff and neat corporate wear for offices. Different needs, one trusted partner, one clear process.",
    icon: Building2,
    metrics: "Medical • Hospitality • School • Security • Corporate • Industrial",
    highlight: "One partner, many industries",
    actionText: "Explore Our Products",
    actionHref: "#products",
    image: "/images/aselus-allproduct.webp",
    imageAlt:
      "Assorted Aselus apparel including blazer, medical scrubs, polo shirt and safety jacket",
  },
  {
    step: "03",
    tagline: "Made In-House, Checked with Care",
    title: "Every Piece Is Stitched and Checked Right Here in Bhubaneswar",
    narrative:
      "Our workshop is the heart of Aselus. Cutting, stitching, printing, embroidery and finishing all happen under one roof, so we keep full control on quality and time. Each order is checked for colour, size, stitching and quantity before it is packed. No shortcuts, no surprises.",
    icon: Factory,
    metrics: "Own workshop • Embroidery & DTF printing • Quality check before packing",
    highlight: "Production under our own eyes",
    actionText: "See How We Work",
    actionHref: "#process",
    image: "/images/aselus-made in-house.webp",
    imageAlt: "Skilled worker stitching fabric on the Aselus workshop floor in Bhubaneswar",
  },
  {
    step: "04",
    tagline: "The Moment of Pride",
    title: "When Your People Put It On and Feel Unified",
    narrative:
      "The true purpose of our work reveals itself when the shipment arrives at your facility. Each piece is steam-pressed, size-inspected, barcoded, and individually poly-packed. When staff put on their new uniforms, they stand taller, work with confidence, and carry your company's banner with unmistakable dignity.",
    icon: HeartHandshake,
    metrics: "Steam-finished packaging • Individual size labeling • Doorstep delivery",
    highlight: "From 10 pieces to 10,000+ units",
    actionText: "Request Bulk Quote",
    actionHref: "#contact",
    image: "/images/aselus-momentpride.webp",
    imageAlt:
      "Aselus Enterprise and Incarnation Uniform showcase at trade media interview demonstrating finished hospital, hotel, corporate, and security uniforms",
  },
];

const capabilities = [
  {
    title: "Custom Apparel",
    copy: "Distinctive garments shaped around your design, artwork and identity.",
    icon: Shirt,
  },
  {
    title: "Industrial Uniforms",
    copy: "Functional workwear for teams and demanding work environments.",
    icon: Factory,
  },
  {
    title: "Corporate Wear",
    copy: "A consistent, professional look for the people behind your business.",
    icon: Building2,
  },
  {
    title: "Medical Uniforms",
    copy: "Practical apparel for healthcare and clinical settings.",
    icon: Stethoscope,
  },
  {
    title: "Hospitality Uniforms",
    copy: "Thoughtful uniform collections for hotels, kitchens and service teams.",
    icon: Utensils,
  },
  {
    title: "School Uniforms",
    copy: "Coordinated schoolwear tailored to institutional requirements.",
    icon: GraduationCap,
  },
  {
    title: "Security Uniforms",
    copy: "Professional uniform solutions that help teams present with confidence.",
    icon: ShieldCheck,
  },
  {
    title: "Custom Merchandise",
    copy: "Personalized products for groups, events and growing brands.",
    icon: Sparkles,
  },
];

const advantages = [
  {
    title: "Customization",
    copy: "Products designed around your requirements, colors and identity.",
    icon: Sparkles,
  },
  {
    title: "Flexible quantities",
    copy: "Support for minimum quantity orders through to large bulk requirements.",
    icon: Layers3,
  },
  {
    title: "Multi-industry experience",
    copy: "Solutions across medical, corporate, hospitality, industrial, education and security.",
    icon: Building2,
  },
  {
    title: "Professional quality",
    copy: "Careful attention to materials, finishing and the way a product comes together.",
    icon: Award,
  },
  {
    title: "Brand focused",
    copy: "Your logo, colors and visual identity are part of the finished product.",
    icon: Shirt,
  },
  {
    title: "One business partner",
    copy: "Multiple apparel and customization requirements brought together.",
    icon: HeartHandshake,
  },
];

function trackCardPointer(event: ReactPointerEvent<HTMLElement>) {
  if (
    event.pointerType === "touch" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;
  const bounds = event.currentTarget.getBoundingClientRect();
  if (!bounds.width || !bounds.height) return;
  const x = (event.clientX - bounds.left) / bounds.width;
  const y = (event.clientY - bounds.top) / bounds.height;
  event.currentTarget.style.setProperty("--tilt-x", `${(x - 0.5) * 10}deg`);
  event.currentTarget.style.setProperty("--tilt-y", `${(0.5 - y) * 10}deg`);
  event.currentTarget.style.setProperty("--pointer-x", `${x * 100}%`);
  event.currentTarget.style.setProperty("--pointer-y", `${y * 100}%`);
}

function resetCardPointer(event: ReactPointerEvent<HTMLElement>) {
  event.currentTarget.style.setProperty("--tilt-x", "0deg");
  event.currentTarget.style.setProperty("--tilt-y", "0deg");
  event.currentTarget.style.setProperty("--pointer-x", "50%");
  event.currentTarget.style.setProperty("--pointer-y", "50%");
}



const galleryFilters = [
  { id: "all", label: "All" },
  { id: "products", label: "Products" },
  { id: "workshop", label: "Workshop & Office" },
  { id: "customers", label: "Happy Customers" },
  { id: "events", label: "Events" },
] as const;

type GalleryFilter = (typeof galleryFilters)[number]["id"];

type GalleryItem = {
  id: string;
  title: string;
  category: string;
  group: Exclude<GalleryFilter, "all">;
  image: string;
  alt: string;
};

const galleryItems: GalleryItem[] = [
  // ---------- PRODUCTS ----------
  {
    id: "p1",
    title: "Custom Apparel Range",
    category: "Products",
    group: "products",
    image: "/images/aselus-apparel-editorial.webp",
    alt: "Assorted apparel including blazer, medical scrubs, polo shirt and safety jacket",
  },
  {
    id: "p2",
    title: "Clinical Medical Scrubs",
    category: "Products",
    group: "products",
    image: "/images/hospitaluniform-all.avif",
    alt: "Blue healthcare scrubs and a white coat",
  },
  {
    id: "p3",
    title: "Custom Brand Polos",
    category: "Products",
    group: "products",
    image: "/images/aselus-customization-studio.webp",
    alt: "Custom polo shirts, embroidery and fabric swatches",
  },
  {
    id: "p4",
    title: "Hotel",
    category: "Products",
    group: "products",
    image: "/images/hoteluniform-all.avif",
    alt: "Chef coat, waistcoat and tailored jackets",
  },
  {
    id: "p5",
    title: "School Uniforms",
    category: "Products",
    group: "products",
    image: "/images/school-all.avif",
    alt: "Navy school blazer, pleated skirt, white shirt, tie and trousers",
  },
  {
    id: "p6",
    title: "Security Uniforms",
    category: "Products",
    group: "products",
    image: "/images/sequritygurduniform-all.avif",
    alt: "Professional blue security uniform shirt and navy trousers",
  },
  {
    id: "p7",
    title: "Packed & Ready to Dispatch",
    category: "Products",
    group: "products",
    image: "/images/aselus-finished-products.webp",
    alt: "Folded custom polo shirts and uniform pieces prepared in packaging",
  },
  {
    id: "p8",
    title: "Industrial Uniform",
    category: "Products",
    group: "products",
    image: "/images/industrialuniform-all.avif",
    alt: "Industrial products",
  },

  // ---------- WORKSHOP & OFFICE ----------
  {
    id: "w1",
    title: "Our Stitching Floor",
    category: "Workshop & Office",
    group: "workshop",
    image: "/images/aselus-about.webp",
    alt: "A worker guiding fabric through a sewing machine",
  },
  {
    id: "w2",
    title: "Bhubaneswar Facility",
    category: "Workshop & Office",
    group: "workshop",
    image: "/images/aselus-made in-house.webp",
    alt: "Aselus stitching workstation and consultation facility in Bhubaneswar",
  },
 {
    id: "w3",
    title: "Bhubaneswar Facility",
    category: "Workshop & Office",
    group: "workshop",
    image: "/images/wo-1.avif",
    alt: "Aselus stitching workstation and consultation facility in Bhubaneswar",
  },
   {
    id: "w4",
    title: "Bhubaneswar Facility",
    category: "Workshop & Office",
    group: "workshop",
    image: "/images/wo-2.avif",
    alt: "Aselus stitching workstation and consultation facility in Bhubaneswar",
  },
   {
    id: "w5",
    title: "Bhubaneswar Facility",
    category: "Workshop & Office",
    group: "workshop",
    image: "/images/wo-3.avif",
    alt: "Aselus stitching workstation and consultation facility in Bhubaneswar",
  },
   {
    id: "w6",
    title: "Bhubaneswar Facility",
    category: "Workshop & Office",
    group: "workshop",
    image: "/images/wo-4.avif",
    alt: "Aselus stitching workstation and consultation facility in Bhubaneswar",
  },
  {
    id: "w7",
    title: "Bhubaneswar Facility",
    category: "Workshop & Office",
    group: "workshop",
    image: "/images/wo-5.avif",
    alt: "Aselus stitching workstation and consultation facility in Bhubaneswar",
  },
  // ---------- HAPPY CUSTOMERS ----------
  {
    id: "c1",
    title: "Uniforms Delivered with Pride",
    category: "Happy Customers",
    group: "customers",
    image: "/images/aselus-happycustomer.webp",
    alt: "Aselus finished hospital, hotel, corporate and security uniforms showcase",
  },
   {
    id: "c2",
    title: "Uniforms Delivered with Pride",
    category: "Happy Customers",
    group: "customers",
    image: "/images/aselus-happycustomer-2.webp",
    alt: "Aselus finished hospital, hotel, corporate and security uniforms showcase",
  },
   {
    id: "c3",
    title: "Uniforms Delivered with Pride",
    category: "Happy Customers",
    group: "customers",
    image: "/images/aselus-happycustomer-3.webp",
    alt: "Aselus finished hospital, hotel, corporate and security uniforms showcase",
  },
   {
    id: "c4",
    title: "Uniforms Delivered with Pride",
    category: "Happy Customers",
    group: "customers",
    image: "/images/aselus-happycustomer-4.webp",
    alt: "Aselus finished hospital, hotel, corporate and security uniforms showcase",
  },
   {
    id: "c5",
    title: "Uniforms Delivered with Pride",
    category: "Happy Customers",
    group: "customers",
    image: "/images/aselus-happycustomer-5.webp",
    alt: "Aselus finished hospital, hotel, corporate and security uniforms showcase",
  },
   {
    id: "c6",
    title: "Uniforms Delivered with Pride",
    category: "Happy Customers",
    group: "customers",
    image: "/images/aselus-happycustomer-6.webp",
    alt: "Aselus finished hospital, hotel, corporate and security uniforms showcase",
  },
 

  // ---------- EVENTS ----------
  {
    id: "e1",
    title: "Trade Exhibition",
    category: "Events",
    group: "events",
    image: "/images/aselus-events-2.webp",
    alt: "Subhadra Behera and the Aselus team demonstrating uniforms to delegates at a trade exhibition",
  },
  {
    id: "e2",
    title: "Trade Exhibition",
    category: "Events",
    group: "events",
    image: "/images/aselus-events-3.webp",
    alt: "Subhadra Behera and the Aselus team demonstrating uniforms to delegates at a trade exhibition",
  },
  {
    id: "e3",
    title: "Trade Exhibition",
    category: "Events",
    group: "events",
    image: "/images/aselus-events-4.webp",
    alt: "Subhadra Behera and the Aselus team demonstrating uniforms to delegates at a trade exhibition",
  },
  {
    id: "e4",
    title: "Trade Exhibition",
    category: "Events",
    group: "events",
    image: "/images/aselus-events-5.webp",
    alt: "Subhadra Behera and the Aselus team demonstrating uniforms to delegates at a trade exhibition",
  },
   {
    id: "e5",
    title: "Trade Exhibition",
    category: "Events",
    group: "events",
    image: "/images/aselus-events-1.avif",
    alt: "Subhadra Behera and the Aselus team demonstrating uniforms to delegates at a trade exhibition",
  },
   {
    id: "e6",
    title: "Trade Exhibition",
    category: "Events",
    group: "events",
    image: "/images/aselus-events-2.avif",
    alt: "Subhadra Behera and the Aselus team demonstrating uniforms to delegates at a trade exhibition",
  },
   {
    id: "e7",
    title: "Trade Exhibition",
    category: "Events",
    group: "events",
    image: "/images/aselus-events-3.avif",
    alt: "Subhadra Behera and the Aselus team demonstrating uniforms to delegates at a trade exhibition",
  },
   {
    id: "e8",
    title: "Trade Exhibition",
    category: "Events",
    group: "events",
    image: "/images/aselus-events-4.avif",
    alt: "Subhadra Behera and the Aselus team demonstrating uniforms to delegates at a trade exhibition",
  },
   {
    id: "e9",
    title: "Trade Exhibition",
    category: "Events",
    group: "events",
    image: "/images/aselus-events-5.avif",
    alt: "Subhadra Behera and the Aselus team demonstrating uniforms to delegates at a trade exhibition",
  },
   {
    id: "e10",
    title: "Trade Exhibition",
    category: "Events",
    group: "events",
    image: "/images/aselus-events-6.avif",
    alt: "Subhadra Behera and the Aselus team demonstrating uniforms to delegates at a trade exhibition",
  },
   {
    id: "e11",
    title: "Trade Exhibition",
    category: "Events",
    group: "events",
    image: "/images/aselus-events-7.avif",
    alt: "Subhadra Behera and the Aselus team demonstrating uniforms to delegates at a trade exhibition",
  },
   {
    id: "e12",
    title: "Trade Exhibition",
    category: "Events",
    group: "events",
    image: "/images/aselus-events-8.avif",
    alt: "Subhadra Behera and the Aselus team demonstrating uniforms to delegates at a trade exhibition",
  },
   {
    id: "e13",
    title: "Trade Exhibition",
    category: "Events",
    group: "events",
    image: "/images/aselus-events-9.avif",
    alt: "Subhadra Behera and the Aselus team demonstrating uniforms to delegates at a trade exhibition",
  },
   {
    id: "e14",
    title: "Trade Exhibition",
    category: "Events",
    group: "events",
    image: "/images/aselus-events-10.avif",
    alt: "Subhadra Behera and the Aselus team demonstrating uniforms to delegates at a trade exhibition",
  },
   {
    id: "e15",
    title: "Trade Exhibition",
    category: "Events",
    group: "events",
    image: "/images/aselus-events-11.avif",
    alt: "Subhadra Behera and the Aselus team demonstrating uniforms to delegates at a trade exhibition",
  },
  {
    id: "e16",
    title: "State Level MSME Trade Fair",
    category: "Events",
    group: "events",
    image: "/images/aselus-events-12.avif",
    alt: "Subhadra Behera and the Aselus team demonstrating uniforms to delegates at a trade exhibition",
  },
  {
    id: "e17",
    title: "State Level MSME Trade Fair",
    category: "Events",
    group: "events",
    image: "/images/aselus-events-13.avif",
    alt: "Subhadra Behera and the Aselus team demonstrating uniforms to delegates at a trade exhibition",
  },
  {
    id: "e18",
    title: "State Level MSME Trade Fair",
    category: "Events",
    group: "events",
    image: "/images/aselus-events-14.avif",
    alt: "Subhadra Behera and the Aselus team demonstrating uniforms to delegates at a trade exhibition",
  },
  {
    id: "e19",
    title: "State Level MSME Trade Fair",
    category: "Events",
    group: "events",
    image: "/images/aselus-events-15.avif",
    alt: "Subhadra Behera and the Aselus team demonstrating uniforms to delegates at a trade exhibition",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="about-section page-gutter" aria-labelledby="about-heading">
      <div className="about-grid section-wrap">
        <div className="about-visual reveal">
          <img
            src="/images/aselus-about.webp"
            alt="An apparel workshop stitching fabric with careful attention to finish"
            loading="lazy"
            decoding="async"
          />
          <div className="about-badge">
            <img src="/images/aselus-logo.png" alt="" className="about-badge-logo" />
            {/* <strong>ASELUS</strong> */}
            <span>Made in Bhubaneswar</span>
          </div>
        </div>
        <div className="about-copy reveal reveal-delay-1">
          <span className="eyebrow">About Aselus</span>
          <h2 id="about-heading" className="section-heading">
            We don’t just make products. <em>We build your identity.</em>
          </h2>
          <p>
            <strong>{company.name}</strong> is a customization-focused apparel and product company
            based in Bhubaneswar, Odisha. We work with businesses, institutions and individuals to
            create uniforms and products that match their brand and daily needs.
          </p>
          <p>
            From small orders to bulk requirements, our focus is simple: good quality, clear
            communication and on-time delivery. We serve medical, corporate, hotel, industrial,
            school, security and custom T-shirt needs.
          </p>
          <div className="about-points">
            <div className="about-point">
              <Check size={16} aria-hidden="true" /> Flexible quantities, from minimum orders to
              bulk
            </div>
            <div className="about-point">
              <Check size={16} aria-hidden="true" /> Apparel for diverse teams and industries
            </div>
            <div className="about-point">
              <Check size={16} aria-hidden="true" /> Custom logos, colors and design details
            </div>
            <div className="about-point">
              <Check size={16} aria-hidden="true" /> A Bhubaneswar-based business partner
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CapabilitiesSection() {
  const [activeChapter, setActiveChapter] = useState(0);

  const chapter = craftChapters[activeChapter];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveChapter((prev) => (prev + 1) % craftChapters.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  if (!chapter) return null;

  const IconComponent = chapter.icon;

  return (
    <section
      className="capabilities-section page-gutter"
      id="story"
      aria-labelledby="capabilities-heading"
    >
      <div className="section-wrap">
        <div className="capabilities-head reveal">
          <div>
            <span className="eyebrow">Aselus Achievements</span>
            <h2 id="capabilities-heading" className="section-heading">
              Moments that make us <em>proud.</em>
            </h2>
          </div>
          <p>
            From exhibition floors to happy teams in new uniforms, here are the milestones that show
            how Aselus works, grows and delivers.
          </p>
        </div>

        {/* Story Chapter Stage */}
        <div className="story-stage-wrapper reveal">
          {/* Chapter Navigation Tabs */}
          <div className="story-stepper-bar" role="tablist" aria-label="Crafting Journey Stages">
            {craftChapters.map((item, index) => (
              <button
                key={item.step}
                type="button"
                role="tab"
                aria-selected={activeChapter === index}
                className={`story-step-btn ${activeChapter === index ? "is-active" : ""}`}
                onClick={() => setActiveChapter(index)}
              >
                <span className="step-num">{item.step}</span>
                <span className="step-name">{item.tagline}</span>
              </button>
            ))}
          </div>

          {/* Active Story Spotlight Card */}
          <div className="story-spotlight-card" role="tabpanel" key={chapter.step}>
            <div className="story-card-left">
              <div className="story-badge-row">
                <span className="story-chapter-chip">CHAPTER {chapter.step} OF 04</span>
                <span className="story-highlight-pill">{chapter.highlight}</span>
              </div>
              <h3 className="story-card-title">{chapter.title}</h3>
              <p className="story-card-narrative">{chapter.narrative}</p>

              <div className="story-metrics-box">
                <span className="story-metrics-label">Craft &amp; Execution Highlights</span>
                <p className="story-metrics-text">{chapter.metrics}</p>
              </div>

              <div className="story-card-cta-row">
                <Button asChild size="lg" className="button-primary story-cta-btn">
                  <a href={chapter.actionHref}>
                    {chapter.actionText} <ArrowRight size={16} aria-hidden="true" />
                  </a>
                </Button>
                <div className="story-chapter-nav">
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="story-nav-arrow"
                    onClick={() =>
                      setActiveChapter((prev) => (prev > 0 ? prev - 1 : craftChapters.length - 1))
                    }
                    aria-label="Previous chapter"
                  >
                    <ChevronLeft size={18} />
                  </Button>
                  <span className="story-nav-index">
                    {activeChapter + 1} / {craftChapters.length}
                  </span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="story-nav-arrow"
                    onClick={() =>
                      setActiveChapter((prev) => (prev < craftChapters.length - 1 ? prev + 1 : 0))
                    }
                    aria-label="Next chapter"
                  >
                    <ChevronRight size={18} />
                  </Button>
                </div>
              </div>
            </div>

            <div className="story-card-right">
              <div className="story-image-showcase">
                <img
                  src={chapter.image}
                  alt={chapter.imageAlt}
                  key={chapter.image}
                  loading="lazy"
                  decoding="async"
                  className="story-facility-img"
                />
                <div className="story-image-gradient" />
                <div className="story-stamp-cluster">
                  <span className="stamp-city">BHUBANESWAR, IN</span>
                  {/* <span className="stamp-id">ASE-WORKSHOP</span> */}
                  <span className="stamp-seal">{chapter.tagline.toUpperCase()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CollectionSection() {
  const [activeIndex, setActiveIndex] = useState(0);

const [selectedSubcategory, setSelectedSubcategory] = useState("");
  const category = categories[activeIndex];
// console.log("PRODUCT CATEGORIES:", categories);
// console.log("ACTIVE CATEGORY:", category);
  if (!category) return null;

  const activeSub = category.subcategories.find((s) => s.name === selectedSubcategory);

  const displayImage = activeSub?.image ?? category.image;
  const displayAlt = activeSub?.imageAlt ?? category.imageAlt;

  return (
    <section
      className="collection-section page-gutter"
      id="products"
      aria-labelledby="collection-heading"
    >
      <div className="section-wrap">
        <div className="collection-heading">
          <div>
            <span className="eyebrow">Product categories</span>
            <h2 id="collection-heading" className="section-heading">
              Our customization <em>collection.</em>
            </h2>
          </div>
          <p>
            Explore uniform and apparel categories for professional teams, organizations and
            individual ideas.
          </p>
        </div>
        <div className="collection-showcase">
          <div className="category-list" role="tablist" aria-label="Product categories">
            {categories.map((item, index) => (
              <Button
                key={item.id}
                type="button"
                variant="ghost"
                role="tab"
                aria-selected={index === activeIndex}
                aria-controls="category-panel"
                id={`category-tab-${item.id}`}
                className="category-tab"
                onClick={() => {
  setActiveIndex(index);
  setSelectedSubcategory("");
}}
              >
                <span>{item.name}</span>
                <small>{String(index + 1).padStart(2, "0")}</small>
                <ChevronRight size={16} aria-hidden="true" />
              </Button>
            ))}
          </div>
          <div
            className="category-stage"
            id="category-panel"
            role="tabpanel"
            aria-labelledby={`category-tab-${category.id}`}
          >
            <div
              className="category-image"
              style={{ "--bg": `url("${displayImage}")` } as CSSProperties}
            >
              <img
                src={displayImage}
                alt={displayAlt}
                key={displayImage}
                loading="lazy"
                decoding="async"
              />
              <div className="category-image-caption">
                <span>Aselus / Collection {String(activeIndex + 1).padStart(2, "0")}</span>
                <span>01 — 07</span>
              </div>
            </div>
            <div className="category-detail" key={category.id}>
              <span className="category-number">
                CATEGORY {String(activeIndex + 1).padStart(2, "0")}
              </span>
              <h3>{category.name}</h3>
              <p>{category.description}</p>
              <span className="subcategory-label">Explore the range</span>
              <div className="subcategory-list" aria-label="Choose a product style">
                {category.subcategories.map((item) => (
                  <Button
                    key={item.name}
                    type="button"
                    variant="ghost"
                    className="subcategory"
                    aria-pressed={selectedSubcategory === item.name}
                    onClick={() =>
  setSelectedSubcategory((prev) => (prev === item.name ? "" : item.name))
}
                  >
                    {item.name}
                  </Button>
                ))}
              </div>
              <p className="category-focus" aria-live="polite">
                Current focus <strong>{selectedSubcategory || category.name}</strong>
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <a className="category-explore" href="#contact">
                  Enquire about {category.name}
                  <ArrowRight size={14} aria-hidden="true" />
                </a>
                {({
                  medical: "/hospital-uniform-manufacturer-odisha",
                  corporate: "/corporate-uniform-manufacturer-odisha",
                  industrial: "/industrial-uniform-manufacturer-odisha",
                  hotel: "/hotel-uniform-manufacturer-odisha",
                  security: "/security-uniform-manufacturer-odisha",
                  school: "/school-uniform-manufacturer-odisha",
                  tshirts: "/t-shirt-manufacturer-odisha",
                } as Record<string, string>)[category.id] && (
                  <Link
                    className="category-explore"
                    to={({
                      medical: "/hospital-uniform-manufacturer-odisha",
                      corporate: "/corporate-uniform-manufacturer-odisha",
                      industrial: "/industrial-uniform-manufacturer-odisha",
                      hotel: "/hotel-uniform-manufacturer-odisha",
                      security: "/security-uniform-manufacturer-odisha",
                      school: "/school-uniform-manufacturer-odisha",
                      tshirts: "/t-shirt-manufacturer-odisha",
                    } as Record<string, string>)[category.id] as "/corporate-uniform-manufacturer-odisha"}
                  >
                    Explore {category.name} details
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function IncartionSection() {
  return (
    <section
      className="incartion-section page-gutter"
      id="incartion"
      aria-labelledby="incartion-heading"
    >
      <div className="incartion-inner section-wrap">
        <div className="incartion-copy reveal">
          <span className="eyebrow">A sister brand by Aselus</span>
          <p className="brand-transition">
            Aselus Enterprise <ArrowRight size={13} aria-hidden="true" /> Incarnation
          </p>
          <h2 className="incartion-title" id="incartion-heading">
            INCARNATION
          </h2>
          <p className="incartion-tagline">Your style. Your design. Your product.</p>
          <p>
            Incarnation is our customization-focused online store, created by Aselus for people who
            want to make a product their own. Explore apparel, add your artwork or logo, personalize
            your design and order online.
          </p>
          <ul className="incartion-steps">
            <li>Choose a product</li>
            <li>Bring your artwork</li>
            <li>Make it yours</li>
            <li>Order online</li>
          </ul>
          {company.incartionStoreUrl !== "#" && (
            <Button asChild size="lg" className="button-primary">
              <a
                href={company.incartionStoreUrl}
                target="_blank"
                rel="noreferrer"
              >
                Shop Incarnation <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
          )}
          <p className="incartion-footnote">
            Incarnation is the online customization brand from {company.shortName}.
          </p>
        </div>
        <div className="incartion-visual reveal reveal-delay-2">
          <div className="incartion-photo-frame">
            <img
              src="/images/incarnation-coming-soon.jpg"
              alt="Incarnation apparel - Coming Soon"
              loading="lazy"
              decoding="async"
              className="incarnation-showcase-img"
            />
            <div className="incartion-photo-gradient" />
            <div className="floating-note">
              <strong>Bespoke Apparel</strong>
              <span>Custom sleeve &amp; chest embroidery</span>
            </div>
            <div className="floating-note-bottom">
              <strong>Coming Soon</strong>
              <span>Online Customization Store</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function WhyAselusSection() {
  return (
    <section className="why-section page-gutter" aria-labelledby="why-heading">
      <div className="section-wrap">
        <div className="why-head reveal">
          <span className="eyebrow">Why choose Aselus</span>
          <h2 className="section-heading" id="why-heading">
            A partner for the <em>whole picture.</em>
          </h2>
        </div>
        <div className="why-grid">
          {advantages.map(({ title, copy, icon: Icon }, index) => (
            <article className={`why-item reveal reveal-delay-${(index % 3) + 1}`} key={title}>
              <Icon className="why-icon" size={22} strokeWidth={1.6} aria-hidden="true" />
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function MissionSection() {
  return (
    <section className="mission-section page-gutter" id="mission" aria-labelledby="mission-heading">
      <div className="section-wrap">
        <div className="mission-head reveal">
          <span className="eyebrow">A direction worth building</span>
          <h2 id="mission-heading" className="section-heading">
            Our mission. <em>Our vision.</em>
          </h2>
        </div>
        <div className="mission-grid">
          <article className="mission-panel reveal">
            <span>Our mission</span>
            <div>
              <h3>
                To make good quality customized apparel and product solutions easy and reliable for
                businesses, institutions and individuals of every size.
              </h3>
              <div className="mission-mark" />
            </div>
          </article>
          <article className="mission-panel reveal reveal-delay-1">
            <span>Our vision</span>
            <div>
              <h3>
                To become a trusted name in customization where quality, creativity and customer
                needs come together under one roof.
              </h3>
              <div className="mission-mark" />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export function LeadershipSection() {
  return (
    <section className="leadership-section page-gutter" aria-labelledby="leadership-heading">
      <div className="leadership-grid section-wrap">
        <div
          className="leader-portrait reveal"
          role="img"
          aria-label={`Portrait of ${company.ownerName}`}
        >
          <img
            src="/images/subhadra-behera.jpg"
            alt={`${company.ownerName} - ${company.ownerDesignation}`}
            loading="lazy"
            decoding="async"
            className="leader-photo"
          />
          <div className="leader-photo-gradient" />
          <div className="leader-caption">
            <span>Leadership</span>
            <span>Bhubaneswar, India</span>
          </div>
        </div>
        <div className="leadership-copy reveal reveal-delay-1">
          <span className="eyebrow">Meet the leadership</span>
          <h2>
            A business built around <em>people.</em>
          </h2>
          <p className="leader-name">{company.ownerName}</p>
          <p className="leader-role">{company.ownerDesignation}</p>
          <p>
            {company.ownerName} leads Aselus with a clear focus on customization, quality and
            long-term customer relationships.
          </p>
          <blockquote>“Every product should represent the people and brand behind it.”</blockquote>
        </div>
      </div>
    </section>
  );
}


export function GallerySection() {
  const [activeFilter, setActiveFilter] = useState<GalleryFilter>("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const visible = galleryItems.filter((i) => activeFilter === "all" || i.group === activeFilter);
  const total = visible.length;
  const isOpen = openIndex !== null;
  const current = openIndex !== null ? visible[openIndex] : undefined;

  const close = () => {
    setOpenIndex(null);
    setZoomed(false);
  };
  const step = (dir: 1 | -1) => {
    setOpenIndex((i) => (i === null || total === 0 ? i : (i + dir + total) % total));
    setZoomed(false);
  };
  const setOriginFrom = (e: { clientX: number; clientY: number }, el: HTMLElement) => {
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const clamp = (v: number) => Math.min(100, Math.max(0, v));
    setOrigin({
      x: clamp(((e.clientX - r.left) / r.width) * 100),
      y: clamp(((e.clientY - r.top) / r.height) * 100),
    });
  };

  // keyboard + page scroll lock while the viewer is open
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenIndex(null);
        setZoomed(false);
      }
      if (e.key === "ArrowRight" && total > 0) {
        setOpenIndex((i) => (i === null ? i : (i + 1) % total));
        setZoomed(false);
      }
      if (e.key === "ArrowLeft" && total > 0) {
        setOpenIndex((i) => (i === null ? i : (i - 1 + total) % total));
        setZoomed(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
      triggerRef.current?.focus();
    };
  }, [isOpen, total]);

  return (
    <section className="gallery-section page-gutter" id="gallery" aria-labelledby="gallery-heading">
      <div className="section-wrap">
        <div className="gallery-intro reveal">
          <span className="eyebrow">Our Gallery</span>
          <h2 className="section-heading" id="gallery-heading">
            Our work, our team, <em>our happy customers.</em>
          </h2>
          <p>
            Products, workshop moments and the people who wear our uniforms. Tap any photo to see it
            larger.
          </p>
        </div>

        <div className="gallery-toolbar" role="group" aria-label="Filter gallery">
          {galleryFilters.map((f) => {
            const count =
              f.id === "all"
                ? galleryItems.length
                : galleryItems.filter((i) => i.group === f.id).length;
            return (
              <button
                key={f.id}
                type="button"
                className="gallery-filter"
                aria-pressed={activeFilter === f.id}
                onClick={() => setActiveFilter(f.id)}
              >
                {f.label}
                <span className="filter-count">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="gallery-masonry" key={activeFilter}>
          {visible.map((item, index) => (
            <button
              key={item.id}
              type="button"
              className="gallery-tile"
              style={{ animationDelay: `${Math.min(index, 8) * 60}ms` }}
              aria-label={`View larger: ${item.title}`}
              onClick={(e) => {
                triggerRef.current = e.currentTarget;
                setZoomed(false);
                setOpenIndex(index);
              }}
            >
              <img src={item.image} alt={item.alt} loading="lazy" decoding="async" />
              <span className="gallery-tile-zoom" aria-hidden="true">
                <ZoomIn size={16} />
              </span>
              <span className="gallery-tile-overlay">
                <small>{item.category}</small>
                <strong>{item.title}</strong>
              </span>
            </button>
          ))}
        </div>
      </div>

      {current ? (
        <div className="gallery-lb" role="dialog" aria-modal="true" aria-label={current.title}>
          <div className="gallery-lb-top">
            <span className="gallery-lb-count">
              {(openIndex ?? 0) + 1} / {total}
            </span>
            <div className="gallery-lb-tools">
              <button
                type="button"
                className="gallery-lb-btn"
                aria-label="Zoom in"
                disabled={zoomed}
                onClick={() => {
                  setOrigin({ x: 50, y: 50 });
                  setZoomed(true);
                }}
              >
                <ZoomIn size={20} />
              </button>
              <button
                type="button"
                className="gallery-lb-btn"
                aria-label="Zoom out"
                disabled={!zoomed}
                onClick={() => setZoomed(false)}
              >
                <ZoomOut size={20} />
              </button>
              <button
                ref={closeRef}
                type="button"
                className="gallery-lb-btn"
                aria-label="Close"
                onClick={close}
              >
                <X size={22} />
              </button>
            </div>
          </div>

          <div
            className="gallery-lb-stage"
            onClick={(e) => {
              if (e.target === e.currentTarget) close();
            }}
          >
            <button
              type="button"
              className="gallery-lb-arrow gallery-lb-prev"
              aria-label="Previous photo"
              onClick={() => step(-1)}
            >
              <ChevronLeft size={26} />
            </button>

            <button
              type="button"
              className={`gallery-lb-frame ${zoomed ? "is-zoomed" : ""}`}
              aria-label={zoomed ? "Zoom out" : "Zoom in"}
              onClick={(e) => {
                if (!zoomed) setOriginFrom(e, e.currentTarget);
                setZoomed((z) => !z);
              }}
              onPointerMove={(e) => {
                if (zoomed) setOriginFrom(e, e.currentTarget);
              }}
            >
              <img
                key={current.image}
                src={current.image}
                alt={current.alt}
                draggable={false}
                style={{
                  transform: zoomed ? "scale(2.4)" : "scale(1)",
                  transformOrigin: `${origin.x}% ${origin.y}%`,
                }}
              />
            </button>

            <button
              type="button"
              className="gallery-lb-arrow gallery-lb-next"
              aria-label="Next photo"
              onClick={() => step(1)}
            >
              <ChevronRight size={26} />
            </button>
          </div>

          <div className="gallery-lb-caption">
            <strong>{current.title}</strong>
            <span>
              {current.category} ·{" "}
              {zoomed ? "Move to look around, click to zoom out" : "Click photo to zoom in"}
            </span>
          </div>
        </div>
      ) : null}
    </section>
  );
}

const processSteps = [
  {
    title: "Requirement & Order Details",
    copy: "We start by understanding your requirement — product type, quantity, sizes, colours, deadline and any special customization needs.",
    image: "/images/process-01-requirement.webp",
  },
  {
    title: "Design Creation & Approval",
    copy: "Our team prepares your design, logo placement or artwork and shares it with you for approval before production begins.",
    image: "/images/process-02-design.webp",
  },
  {
    title: "Fabric + Printing Method",
    copy: "We help you choose the right fabric and the most suitable customization method — such as DTF, screen printing, embroidery or other options — based on your design, usage and budget.",
    image: "/images/process-03-fabric.webp",
  },
  {
    title: "Production & Manufacturing",
    copy: "Once everything is approved, we begin cutting, stitching, printing, embroidery and finishing according to the approved specifications.",
    image: "/images/process-04-production.webp",
  },
  {
    title: "Quality Check",
    copy: "Every order is checked for print accuracy, colour consistency, fabric quality, stitching, sizing and quantity before it moves to packing.",
    image: "/images/process-05-quality.webp",
  },
  {
    title: "Packaging & Preparation",
    copy: "Finished garments are neatly packed and labelled by size and quantity, making the order easy for your team to receive and distribute.",
    image: "/images/process-06-packaging.webp",
  },
  {
    title: "Delivery",
    copy: "Your completed order is dispatched according to the agreed timeline. We keep you updated so you know when to expect it.",
    image: "/images/process-07-delivery.webp",
  },
  {
    title: "Post-Delivery Support",
    copy: "Our relationship does not end after delivery. We remain available for feedback, adjustments and your future customization requirements.",
    image: "/images/process-08-support.webp",
  },
];


const PROCESS_CYCLE = 10; // seconds for one full 1 → 8 trip (keep in sync with CSS)

type ProcessPath = { d: string; w: number; h: number; delays: number[] };

export function ProcessSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLElement | null)[]>([]);
  const nodeRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [path, setPath] = useState<ProcessPath | null>(null);

  // Measure the 8 number-dots and draw one snake path through them (desktop only)
  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const desktop = window.matchMedia("(min-width: 821px)");

    const build = () => {
      if (!desktop.matches) {
        setPath(null);
        return;
      }
      const pts: { x: number; y: number }[] = [];
      for (let i = 0; i < processSteps.length; i++) {
        const step = stepRefs.current[i];
        const node = nodeRefs.current[i];
        if (!step || !node) return;
        pts.push({
          x: step.offsetLeft + node.offsetLeft + node.offsetWidth / 2,
          y: step.offsetTop + node.offsetTop + node.offsetHeight / 2,
        });
      }
      const first = pts[0];
      const rowTwoStart = pts[4];
      const last = pts[pts.length - 1];
      const firstStep = stepRefs.current[0];
      const fifthStep = stepRefs.current[4];
      if (!first || !rowTwoStart || !last || !firstStep || !fifthStep) return;

      const r = 22; // corner radius
      const xTurn = track.offsetWidth - 14; // right-side turn after step 4
      const xDrop = rowTwoStart.x; // line drops straight into step 5's number
      const y1 = first.y; // row 1 line height
      const y2 = rowTwoStart.y; // row 2 line height
      const yMid = (firstStep.offsetTop + firstStep.offsetHeight + fifthStep.offsetTop) / 2;

      // 1 → 4 (left to right), down the right side, back left between the rows,
      // drop into step 5, then 5 → 8 (left to right)
      const d = [
        `M ${first.x} ${y1}`,
        `H ${xTurn - r}`,
        `A ${r} ${r} 0 0 1 ${xTurn} ${y1 + r}`,
        `V ${yMid - r}`,
        `A ${r} ${r} 0 0 1 ${xTurn - r} ${yMid}`,
        `H ${xDrop + r}`,
        `A ${r} ${r} 0 0 0 ${xDrop} ${yMid + r}`,
        `V ${y2 - r}`,
        `A ${r} ${r} 0 0 0 ${xDrop + r} ${y2}`,
        `H ${last.x}`,
      ].join(" ");

      // distance along the path → delay for each number glow
      const arc = (Math.PI * r) / 2;
      const row1 = xTurn - r - first.x;
      const down1 = yMid - y1 - 2 * r;
      const across = xTurn - r - (xDrop + r);
      const down2 = y2 - yMid - 2 * r;
      const beforeRow2 = row1 + 4 * arc + down1 + across + down2;
      const total = beforeRow2 + (last.x - rowTwoStart.x);
      const delays = pts.map((p, i) => {
        const dist = i < 4 ? p.x - first.x : beforeRow2 + (p.x - rowTwoStart.x);
        return (dist / total) * PROCESS_CYCLE;
      });

      setPath({ d, w: track.offsetWidth, h: track.offsetHeight, delays });
    };

    build();
    const observer = new ResizeObserver(build);
    observer.observe(track);
    desktop.addEventListener("change", build);
    window.addEventListener("load", build);
    return () => {
      observer.disconnect();
      desktop.removeEventListener("change", build);
      window.removeEventListener("load", build);
    };
  }, []);

  return (
    <section className="process-section page-gutter" id="process" aria-labelledby="process-heading">
      <div className="section-wrap">
        <div className="process-head reveal">
          <span className="eyebrow">How we work</span>
          <h2 className="section-heading" id="process-heading">
            From order to <em>delivery</em> — simple &amp; clear.
          </h2>
          <p>
            A simple 8-step journey so you always know what happens next — from your first
            requirement to final delivery and support.
          </p>
        </div>

        <div className="process-track" ref={trackRef}>
          {path && (
            <svg
              key={path.d}
              className="process-path"
              width={path.w}
              height={path.h}
              viewBox={`0 0 ${path.w} ${path.h}`}
              aria-hidden="true"
              focusable="false"
            >
              <path d={path.d} className="process-path-base" />
              <path d={path.d} className="process-path-flow" pathLength={100} />
              <circle r="5.5" className="process-path-dot">
                <animateMotion dur={`${PROCESS_CYCLE}s`} repeatCount="indefinite" path={path.d} />
              </circle>
            </svg>
          )}

          <div className="process-grid">
            {processSteps.map((step, index) => (
              <article
                className={`process-step reveal reveal-delay-${(index % 3) + 1}`}
                key={step.title}
                ref={(el) => {
                  stepRefs.current[index] = el;
                }}
                style={
                  {
                    "--i": index,
                    "--t": `${path?.delays[index] ?? 0}s`,
                  } as CSSProperties
                }
              >
                <div className="process-node-row">
                  <span
                    className="process-node"
                    aria-hidden="true"
                    ref={(el) => {
                      nodeRefs.current[index] = el;
                    }}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="process-card">
                  <div className="process-card-img">
                    <img src={step.image} alt={step.title} loading="lazy" decoding="async" />
                  </div>
                  <div className="process-card-body">
                    <span className="process-step-label">
                      STEP {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3>{step.title}</h3>
                    <p>{step.copy}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function BulkCallout() {
  return (
    <section className="bulk-cta page-gutter" aria-labelledby="bulk-heading">
      <div className="bulk-inner section-wrap">
        <div className="bulk-copy reveal">
          <span className="eyebrow">For teams, institutions &amp; business</span>
          <h2 className="section-heading" id="bulk-heading">
            Need custom products in bulk?
          </h2>
          <p>
            Whether you need uniforms for a team, organization, institution or business, let's build
            a solution around your requirements.
          </p>
        </div>
        <div className="bulk-actions reveal reveal-delay-1">
          <Button asChild size="lg" className="button-primary">
            <a href="#contact">
              Request a quote <ArrowRight aria-hidden="true" />
            </a>
          </Button>
          <Button asChild size="lg" variant="outline" className="button-secondary">
            <a href={company.socialLinks.whatsapp} target="_blank" rel="noreferrer">
              Talk on WhatsApp <ArrowUpRight aria-hidden="true" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
