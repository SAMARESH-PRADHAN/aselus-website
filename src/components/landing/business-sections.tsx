import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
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
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { company } from "@/config/company";
import { categories } from "@/data/categories";

const craftChapters = [
  {
    step: "01",
    tagline: "The Listening Table",
    title: "Every Uniform Begins With Your Team's Daily Reality",
    narrative:
      "We don't pull generic stock off a shelf. Whether you are outfitting a hospital ICU, a hotel kitchen, a factory floor, or an emerging business, we sit down with your requirement. We study who wears it, the climate they work in, how many hours they stand, and the exact colors that make your organization instantly recognizable.",
    icon: Sparkles,
    metrics: "Custom consultation • Fabric selection • Pantone matching",
    highlight: "Built for Odisha & India's climate",
    actionText: "Discuss Your Brief",
    actionHref: "#contact",
    image: "/images/aselus-facility-workshop.jpg",
    imageAlt: "Aselus stitching workstation and consultation facility in Bhubaneswar",
  },
  {
    step: "02",
    tagline: "Material & Pattern Engineering",
    title: "Weaving Durability, Breathability & Clean Form",
    narrative:
      "Fabric is the soul of apparel. For clinical scrubs, we source fluid-resistant, 4-way stretch poly-spandex. For corporate teams, crisp wrinkle-free poly-viscose. For industrial crews, rugged tear-resistant ripstop. Each pattern is digitally mapped to ensure ergonomic arm and shoulder movement throughout demanding work shifts.",
    icon: Layers3,
    metrics: "Bio-washed cotton • Antimicrobial finishes • Reinforced stress seams",
    highlight: "Tested for 100+ industrial wash cycles",
    actionText: "Explore Fabrics in Gallery",
    actionHref: "#gallery",
    image: "/images/aselus-product-exhibition.jpg",
    imageAlt: "Subhadra Behera and the Aselus team demonstrating custom uniforms, industrial safety wear, and apparel fabrics to delegates at trade exhibition",
  },
  {
    step: "03",
    tagline: "The Bhubaneswar Workshop",
    title: "Precision Stitching, Embroidery & Digital Artistry",
    narrative:
      "Right here on our workshop floor, skilled artisans and high-speed multi-head embroidery machines translate your logo into sharp, vibrant needlework. From 3D puff embroidery and high-definition Direct-to-Film (DTF) prints to double-needle safety lockstitches, every detail is crafted under multi-point quality supervision.",
    icon: Factory,
    metrics: "Multi-head computerized embroidery • Direct-to-Film (DTF) • Double-needle stitching",
    highlight: "100% In-house production control",
    actionText: "See Workshop Photos",
    actionHref: "#gallery",
    image: "/images/aselus-workshop.webp",
    imageAlt: "Careful precision sewing and stitching on our workshop floor",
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
    image: "/images/aselus-moment-of-pride.jpg",
    imageAlt: "Aselus Enterprise and Incarnation Uniform showcase at trade media interview demonstrating finished hospital, hotel, corporate, and security uniforms",
  },
];

const capabilities = [
  { title: "Custom Apparel", copy: "Distinctive garments shaped around your design, artwork and identity.", icon: Shirt },
  { title: "Industrial Uniforms", copy: "Functional workwear for teams and demanding work environments.", icon: Factory },
  { title: "Corporate Wear", copy: "A consistent, professional look for the people behind your business.", icon: Building2 },
  { title: "Medical Uniforms", copy: "Practical apparel for healthcare and clinical settings.", icon: Stethoscope },
  { title: "Hospitality Uniforms", copy: "Thoughtful uniform collections for hotels, kitchens and service teams.", icon: Utensils },
  { title: "School Uniforms", copy: "Coordinated schoolwear tailored to institutional requirements.", icon: GraduationCap },
  { title: "Security Uniforms", copy: "Professional uniform solutions that help teams present with confidence.", icon: ShieldCheck },
  { title: "Custom Merchandise", copy: "Personalized products for groups, events and growing brands.", icon: Sparkles },
];

const advantages = [
  { title: "Customization", copy: "Products designed around your requirements, colors and identity.", icon: Sparkles },
  { title: "Flexible quantities", copy: "Support for minimum quantity orders through to large bulk requirements.", icon: Layers3 },
  { title: "Multi-industry experience", copy: "Solutions across medical, corporate, hospitality, industrial, education and security.", icon: Building2 },
  { title: "Professional quality", copy: "Careful attention to materials, finishing and the way a product comes together.", icon: Award },
  { title: "Brand focused", copy: "Your logo, colors and visual identity are part of the finished product.", icon: Shirt },
  { title: "One business partner", copy: "Multiple apparel and customization requirements brought together.", icon: HeartHandshake },
];

function trackCardPointer(event: ReactPointerEvent<HTMLElement>) {
  if (event.pointerType === "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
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
  { id: "all", label: "All creations" },
  { id: "health", label: "Healthcare & safety" },
  { id: "workwear", label: "Corporate & hospitality" },
  { id: "studio", label: "Custom studio & workshop" },
] as const;

type GalleryFilter = (typeof galleryFilters)[number]["id"];

const galleryItems = [
  {
    id: "ASE-01",
    title: "A Range of Possibilities",
    category: "Custom Apparel",
    group: "studio",
    image: "/images/aselus-apparel-editorial.webp",
    alt: "Assorted apparel including blazer, medical scrubs, polo shirt and safety jacket",
    detail: "Comprehensive apparel programs covering bespoke tailoring, active uniforms, corporate workwear, and industrial wear under one roof.",
    specs: "Poly-viscose & breathable cotton blends",
    methods: ["Custom Embroidery", "Direct-to-Film (DTF)", "Screen Print"],
    bentoSpan: "gallery-card-hero",
    tag: "Signature Showcase"
  },
  {
    id: "ASE-02",
    title: "Clinical Medical Scrubs",
    category: "Medical Uniforms",
    group: "health",
    image: "/images/aselus-medical-uniform.webp",
    alt: "Blue healthcare scrubs and a white coat",
    detail: "Antimicrobial, wrinkle-resistant scrubs and lab coats engineered for doctors, nurses, and laboratory personnel with ergonomic fit.",
    specs: "Four-way stretch, anti-fluid treatment",
    methods: ["Precision Embroidery", "Heat Transfer Monograms"],
    bentoSpan: "gallery-card-tall",
    tag: "Hospital Grade"
  },
  {
    id: "ASE-03",
    title: "Custom Brand Studio",
    category: "Customization",
    group: "studio",
    image: "/images/aselus-customization-studio.webp",
    alt: "Custom polo shirts, embroidery and fabric swatches",
    detail: "High-density embroidery, custom ribbing, and Pantone-matched collar details designed to express your company's distinctive brand identity.",
    specs: "100% Pique Cotton / Honeycomb Combed",
    methods: ["3D Puff Embroidery", "Silicone Badge", "Sublimation"],
    bentoSpan: "gallery-card-standard",
    tag: "Bespoke Details"
  },
  {
    id: "ASE-04",
    title: "Hospitality & Chef Wear",
    category: "Hospitality & Corporate",
    group: "workwear",
    image: "/images/aselus-hospitality-uniform.webp",
    alt: "Chef coat, waistcoat and tailored corporate jackets",
    detail: "Stain-repellent executive chef coats, fine dining service aprons, and tailored front-desk blazers that elevate customer impressions.",
    specs: "Thermal-wicking drill cotton & stain barrier",
    methods: ["Metallic Thread Embroidery", "Laser Etched Buttons"],
    bentoSpan: "gallery-card-wide",
    tag: "Executive Line"
  },
  {
    id: "ASE-05",
    title: "Institutional Schoolwear",
    category: "School Uniforms",
    group: "workwear",
    image: "/images/aselus-school-uniform.webp",
    alt: "Navy school blazer, pleated skirt, white shirt, tie and trousers",
    detail: "Durable school blazers, skirts, shirts, and ties built with reinforced seams for long-lasting daily student wear and consistent school colorways.",
    specs: "Fade-resistant colorfast suiting wool/poly",
    methods: ["School Crest Crest-Patch", "Woven Tie Emblems"],
    bentoSpan: "gallery-card-standard",
    tag: "Institutional"
  },
  {
    id: "ASE-06",
    title: "Security & Guard Uniforms",
    category: "Security Uniforms",
    group: "health",
    image: "/images/aselus-security-uniform.webp",
    alt: "Professional blue security uniform shirt and navy trousers",
    detail: "Heavy-duty duty shirts, cargo tactical pants, epaulette trims, and high-visibility reflective elements designed for safety personnel.",
    specs: "Ripstop weave fabric with reinforced stress points",
    methods: ["Badge Patchwork", "Reflective Vinyl Print"],
    bentoSpan: "gallery-card-standard",
    tag: "High Durability"
  },
  {
    id: "ASE-07",
    title: "Precision Stitching Workshop",
    category: "Workshop & Production",
    group: "studio",
    image: "/images/aselus-workshop.webp",
    alt: "A worker carefully guiding blue-trimmed fabric through a sewing machine",
    detail: "Our in-house fabrication floor where skilled technicians oversee pattern cutting, flatlock stitching, and multi-point quality inspections.",
    specs: "Double-needle lockstitch & safety overlock",
    methods: ["In-house Craftsmanship", "Rigorous QC Protocol"],
    bentoSpan: "gallery-card-wide",
    tag: "Craft & Making"
  },
  {
    id: "ASE-08",
    title: "Packaged & Ready for Dispatch",
    category: "Finished Products",
    group: "studio",
    image: "/images/aselus-finished-products.webp",
    alt: "Folded custom polo shirts and uniform pieces prepared in packaging",
    detail: "Each production run is steam-ironed, individually poly-packed, size-labeled, and boxed for reliable bulk delivery across India.",
    specs: "Barcoded & individual sanitized pack",
    methods: ["Custom Hangtags", "Branded Polybag Packaging"],
    bentoSpan: "gallery-card-tall",
    tag: "Bulk Readiness"
  },
];

export function AboutSection() {
  return (
    <section id="about" className="about-section page-gutter" aria-labelledby="about-heading">
      <div className="about-grid section-wrap">
        <div className="about-visual reveal">
          <img src="/images/aselus-workshop.webp" alt="An apparel workshop stitching fabric with careful attention to finish" loading="lazy" decoding="async" />
          <div className="about-stamp"><strong>01—∞</strong><span>From one idea to a whole team</span></div>
        </div>
        <div className="about-copy reveal reveal-delay-1">
          <span className="eyebrow">About Aselus</span>
          <h2 id="about-heading" className="section-heading">We don't just make products. <em>We build your identity.</em></h2>
          <p><strong>{company.name}</strong> is a customization-focused apparel and product solutions company based in Bhubaneswar, Odisha. We work with customers, businesses, institutions and organizations to create products around their requirements.</p>
          <p>From small quantity customization to bulk requirements, our focus is practical, professional and brand-focused. Our capabilities span medical, corporate, hospitality, industrial, school, security and customized apparel needs.</p>
          <div className="about-points">
            <div className="about-point"><Check size={16} aria-hidden="true" /> Flexible quantities, from minimum orders to bulk</div>
            <div className="about-point"><Check size={16} aria-hidden="true" /> Apparel for diverse teams and industries</div>
            <div className="about-point"><Check size={16} aria-hidden="true" /> Custom logos, colors and design details</div>
            <div className="about-point"><Check size={16} aria-hidden="true" /> A Bhubaneswar-based business partner</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CapabilitiesSection() {
  const [activeChapter, setActiveChapter] = useState(0);
  const chapter = craftChapters[activeChapter] ?? craftChapters[0];
  const IconComponent = chapter.icon;

  return (
    <section className="capabilities-section page-gutter" id="story" aria-labelledby="capabilities-heading">
      <div className="section-wrap">
        <div className="capabilities-head reveal">
          <div>
            <span className="eyebrow">The Aselus Journey • From Thread to Identity</span>
            <h2 id="capabilities-heading" className="section-heading">How we transform a requirement into <em>team pride.</em></h2>
          </div>
          <p>We don't just sell apparel off racks. Here is the craft, science, and care poured into every single uniform manufactured in our workshop.</p>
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
                    onClick={() => setActiveChapter((prev) => (prev > 0 ? prev - 1 : craftChapters.length - 1))}
                    aria-label="Previous chapter"
                  >
                    <ChevronLeft size={18} />
                  </Button>
                  <span className="story-nav-index">{activeChapter + 1} / {craftChapters.length}</span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="story-nav-arrow"
                    onClick={() => setActiveChapter((prev) => (prev < craftChapters.length - 1 ? prev + 1 : 0))}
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
                  <span className="stamp-id">ASE-WORKSHOP</span>
                  <span className="stamp-seal">{chapter.tagline.toUpperCase()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Supporting Industry Specialties Grid */}
        <div className="story-disciplines-heading reveal">
          <span className="eyebrow">Industries We Craft For Daily</span>
          <p>Purpose-engineered garment solutions tailored to demanding workplace conditions across India.</p>
        </div>

        <div className="capability-grid">
          {capabilities.map(({ title, copy, icon: Icon }, index) => (
            <article className={`capability-item reveal reveal-delay-${(index % 4) + 1}`} key={title} onPointerMove={trackCardPointer} onPointerLeave={resetCardPointer}>
              <span className="capability-icon"><Icon size={20} strokeWidth={1.6} aria-hidden="true" /></span>
              <div>
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CollectionSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedSubcategory, setSelectedSubcategory] = useState(categories[0]?.subcategories[0] ?? "");
  const category = categories[activeIndex] ?? categories[0];
  if (!category) return null;

  return (
    <section className="collection-section page-gutter" id="products" aria-labelledby="collection-heading">
      <div className="section-wrap">
        <div className="collection-heading reveal">
          <div><span className="eyebrow">Product categories</span><h2 id="collection-heading" className="section-heading">Our customization <em>collection.</em></h2></div>
          <p>Explore uniform and apparel categories for professional teams, organizations and individual ideas.</p>
        </div>
        <div className="collection-showcase reveal">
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
                  setSelectedSubcategory(item.subcategories[0] ?? "");
                }}
              >
                <span>{item.name}</span><small>{String(index + 1).padStart(2, "0")}</small><ChevronRight size={16} aria-hidden="true" />
              </Button>
            ))}
          </div>
          <div className="category-stage" id="category-panel" role="tabpanel" aria-labelledby={`category-tab-${category.id}`}>
            <div className="category-image">
              <img src={category.image} alt={category.imageAlt} key={category.image} loading="lazy" decoding="async" />
              <div className="category-image-caption"><span>Aselus / Collection {String(activeIndex + 1).padStart(2, "0")}</span><span>01 — 07</span></div>
            </div>
            <div className="category-detail" key={category.id}>
              <span className="category-number">CATEGORY {String(activeIndex + 1).padStart(2, "0")}</span>
              <h3>{category.name}</h3>
              <p>{category.description}</p>
              <span className="subcategory-label">Explore the range</span>
              <div className="subcategory-list" aria-label="Choose a product style">
                {category.subcategories.map((item) => (
                  <Button className="subcategory" key={item} type="button" variant="ghost" aria-pressed={selectedSubcategory === item} onClick={() => setSelectedSubcategory(item)}>{item}</Button>
                ))}
              </div>
              <p className="category-focus" aria-live="polite">Current focus <strong>{selectedSubcategory || category.name}</strong></p>
              <a className="category-explore" href="#contact">Explore category <ArrowRight size={15} aria-hidden="true" /></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function IncartionSection() {
  return (
    <section className="incartion-section page-gutter" id="incartion" aria-labelledby="incartion-heading">
      <div className="incartion-inner section-wrap">
        <div className="incartion-copy reveal">
          <span className="eyebrow">A sister brand by Aselus</span>
          <p className="brand-transition">Aselus Enterprise <ArrowRight size={13} aria-hidden="true" /> Incarnation</p>
          <h2 className="incartion-title" id="incartion-heading">INCARNATION</h2>
          <p className="incartion-tagline">Your style. Your design. Your product.</p>
          <p>Incarnation is our customization-focused online store, created by Aselus for people who want to make a product their own. Explore apparel, add your artwork or logo, personalize your design and order online.</p>
          <ul className="incartion-steps">
            <li>Choose a product</li><li>Bring your artwork</li><li>Make it yours</li><li>Order online</li>
          </ul>
          <Button asChild size="lg" className="button-primary">
            <a href={company.incartionStoreUrl} target={company.incartionStoreUrl === "#" ? undefined : "_blank"} rel="noreferrer">Shop Incarnation <ArrowUpRight aria-hidden="true" /></a>
          </Button>
          <p className="incartion-footnote">Incarnation is the online customization brand from {company.shortName}.</p>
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
        <div className="why-head reveal"><span className="eyebrow">Why choose Aselus</span><h2 className="section-heading" id="why-heading">A partner for the <em>whole picture.</em></h2></div>
        <div className="why-grid">
          {advantages.map(({ title, copy, icon: Icon }, index) => (
            <article className={`why-item reveal reveal-delay-${(index % 3) + 1}`} key={title}>
              <Icon className="why-icon" size={22} strokeWidth={1.6} aria-hidden="true" />
              <h3>{title}</h3><p>{copy}</p>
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
        <div className="mission-head reveal"><span className="eyebrow">A direction worth building</span><h2 id="mission-heading" className="section-heading">Our mission. <em>Our vision.</em></h2></div>
        <div className="mission-grid">
          <article className="mission-panel reveal"><span>Our mission</span><div><h3>To make customized apparel and product solutions accessible, professional and reliable for businesses, institutions and individuals of every scale.</h3><div className="mission-mark" /></div></article>
          <article className="mission-panel reveal reveal-delay-1"><span>Our vision</span><div><h3>To build a trusted customization and apparel ecosystem where quality, creativity, technology and customer requirements come together.</h3><div className="mission-mark" /></div></article>
        </div>
      </div>
    </section>
  );
}

export function LeadershipSection() {
  return (
    <section className="leadership-section page-gutter" aria-labelledby="leadership-heading">
      <div className="leadership-grid section-wrap">
        <div className="leader-portrait reveal" role="img" aria-label={`Portrait of ${company.ownerName}`}>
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
          <h2 id="leadership-heading" className="section-heading">A business built around <em>people.</em></h2>
          <p className="leader-name">{company.ownerName}</p>
          <p className="leader-role">{company.ownerDesignation}</p>
          <p>{company.ownerName} leads {company.name} with a focus on customization, quality, customer relationships and building a scalable apparel and product business.</p>
          <blockquote className="leader-quote">“Every product should represent the people and brand behind it.”</blockquote>
        </div>
      </div>
    </section>
  );
}

export function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<(typeof galleryItems)[number] | null>(null);
  const [activeFilter, setActiveFilter] = useState<GalleryFilter>("all");
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const visibleItems = galleryItems.filter((item) => activeFilter === "all" || item.group === activeFilter);

  useEffect(() => {
    if (!selectedImage) {
      triggerRef.current?.focus();
      triggerRef.current = null;
      return;
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedImage(null);
      if (event.key === "ArrowRight") {
        const currentIndex = visibleItems.findIndex((it) => it.id === selectedImage.id);
        if (currentIndex !== -1 && currentIndex < visibleItems.length - 1) {
          setSelectedImage(visibleItems[currentIndex + 1]);
        }
      }
      if (event.key === "ArrowLeft") {
        const currentIndex = visibleItems.findIndex((it) => it.id === selectedImage.id);
        if (currentIndex > 0) {
          setSelectedImage(visibleItems[currentIndex - 1]);
        }
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedImage, visibleItems]);

  const handleNext = () => {
    if (!selectedImage) return;
    const currentIndex = visibleItems.findIndex((it) => it.id === selectedImage.id);
    if (currentIndex !== -1 && currentIndex < visibleItems.length - 1) {
      setSelectedImage(visibleItems[currentIndex + 1]);
    } else {
      setSelectedImage(visibleItems[0]); // loop back
    }
  };

  const handlePrev = () => {
    if (!selectedImage) return;
    const currentIndex = visibleItems.findIndex((it) => it.id === selectedImage.id);
    if (currentIndex > 0) {
      setSelectedImage(visibleItems[currentIndex - 1]);
    } else {
      setSelectedImage(visibleItems[visibleItems.length - 1]); // loop to end
    }
  };

  return (
    <section className="gallery-section page-gutter" id="gallery" aria-labelledby="gallery-heading">
      <div className="section-wrap">
        <div className="gallery-head reveal">
          <div>
            <span className="eyebrow">Visual Archive &amp; Lookbook</span>
            <h2 className="section-heading" id="gallery-heading">From Concept to <em>Finished Product.</em></h2>
          </div>
          <div className="gallery-head-meta">
            <p>Explore real production pieces, high-definition apparel textures, and precision finishing made for brands across India.</p>
            <div className="gallery-stats-pill">
              <span><strong>8+</strong> Curated Disciplines</span>
              <span className="sep" aria-hidden="true">•</span>
              <span>100% In-house Finish</span>
            </div>
          </div>
        </div>

        <div className="gallery-toolbar reveal" role="group" aria-label="Filter gallery">
          {galleryFilters.map((filter) => {
            const count = filter.id === "all" ? galleryItems.length : galleryItems.filter((it) => it.group === filter.id).length;
            return (
              <Button
                key={filter.id}
                className="gallery-filter"
                type="button"
                variant="ghost"
                aria-pressed={activeFilter === filter.id}
                onClick={() => setActiveFilter(filter.id)}
              >
                <span>{filter.label}</span>
                <span className="filter-count">{count}</span>
              </Button>
            );
          })}
        </div>

        <div className="gallery-bento-grid" aria-live="polite">
          {visibleItems.map((item, index) => (
            <div
              className={`gallery-bento-card ${item.bentoSpan} reveal reveal-delay-${(index % 4) + 1}`}
              key={item.id}
              tabIndex={0}
              role="button"
              aria-label={`Inspect ${item.category}: ${item.title}`}
              onPointerMove={trackCardPointer}
              onPointerLeave={resetCardPointer}
              onClick={(event) => {
                triggerRef.current = event.currentTarget as unknown as HTMLButtonElement;
                setSelectedImage(item);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedImage(item);
                }
              }}
            >
              <div className="gallery-card-media">
                <img src={item.image} alt={item.alt} loading="lazy" decoding="async" />
                <div className="gallery-card-gradient" />
              </div>

              <div className="gallery-card-badge-row">
                <span className="gallery-pill-id">{item.id}</span>
                <span className="gallery-pill-tag">{item.tag}</span>
              </div>

              <div className="gallery-card-footer">
                <div className="gallery-card-text">
                  <span className="gallery-card-category">{item.category}</span>
                  <h3 className="gallery-card-title">{item.title}</h3>
                </div>
                <div className="gallery-card-action" aria-hidden="true">
                  <span className="gallery-hover-action">Quick View</span>
                  <span className="gallery-icon-circle"><ArrowUpRight size={17} /></span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedImage ? (
        <div className="lightbox" role="presentation" onClick={(event) => { if (event.target === event.currentTarget) setSelectedImage(null); }}>
          <section className="lightbox-content lightbox-bento-modal" role="dialog" aria-modal="true" aria-labelledby="gallery-dialog-title" aria-describedby="gallery-dialog-description">
            <Button
              ref={closeButtonRef}
              className="lightbox-close"
              size="icon"
              variant="outline"
              aria-label="Close inspection"
              type="button"
              onClick={() => setSelectedImage(null)}
            >
              <X size={20} />
            </Button>

            <div className="lightbox-bento-layout">
              <div className="lightbox-visual-pane">
                <img src={selectedImage.image} alt={selectedImage.alt} />
                <div className="lightbox-nav-strip">
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="lightbox-nav-btn"
                    onClick={handlePrev}
                    aria-label="Previous photograph"
                  >
                    <ChevronLeft size={20} />
                  </Button>
                  <span className="lightbox-counter">
                    {visibleItems.findIndex((it) => it.id === selectedImage.id) + 1} / {visibleItems.length}
                  </span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="lightbox-nav-btn"
                    onClick={handleNext}
                    aria-label="Next photograph"
                  >
                    <ChevronRight size={20} />
                  </Button>
                </div>
                <span className="lightbox-img-meta">{selectedImage.id} • ASELUS PRODUCTION LAB</span>
              </div>

              <div className="lightbox-specs-pane">
                <div className="lightbox-header-group">
                  <div className="lightbox-category-pill">
                    <span>{selectedImage.category}</span>
                    <span className="lightbox-tag-highlight">{selectedImage.tag}</span>
                  </div>
                  <h3 id="gallery-dialog-title">{selectedImage.title}</h3>
                </div>

                <p id="gallery-dialog-description" className="lightbox-description">
                  {selectedImage.detail}
                </p>

                <div className="lightbox-spec-card">
                  <span className="spec-label">Material &amp; Weave Specifications</span>
                  <p className="spec-value">{selectedImage.specs}</p>
                </div>

                <div className="lightbox-spec-card">
                  <span className="spec-label">Available Customization Techniques</span>
                  <div className="spec-tags-wrap">
                    {selectedImage.methods.map((method) => (
                      <span key={method} className="method-pill">{method}</span>
                    ))}
                  </div>
                </div>

                <div className="lightbox-notes-box">
                  <strong>Bulk &amp; Institutional Ordering:</strong>
                  <p>Flexible sizing, custom pantone dye lots, and branded embroidery samples available on request.</p>
                </div>

                <div className="lightbox-cta-bar">
                  <a
                    className="lightbox-primary-cta"
                    href="#contact"
                    onClick={() => setSelectedImage(null)}
                  >
                    Enquire for this Style <ArrowRight size={16} aria-hidden="true" />
                  </a>
                  <a
                    className="lightbox-whatsapp-cta"
                    href={`${company.socialLinks.whatsapp}?text=Hi%20Aselus,%20I%20am%20interested%20in%20${encodeURIComponent(selectedImage.title)}%20(${selectedImage.id})`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    WhatsApp <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </section>
        </div>
      ) : null}
    </section>
  );
}

const processSteps = [
  { title: "Tell us your requirement", copy: "Share your product and customization needs." },
  { title: "Choose your product", copy: "Select apparel or a product category for your team." },
  { title: "Customize", copy: "Add your logo, design, colors, name or other details." },
  { title: "Production", copy: "Our team prepares your customized order." },
  { title: "Delivery", copy: "Your finished products are prepared for delivery." },
];

export function ProcessSection() {
  return (
    <section className="process-section page-gutter" aria-labelledby="process-heading">
      <div className="section-wrap">
        <div className="process-head reveal"><span className="eyebrow">How it comes together</span><h2 className="section-heading" id="process-heading">From requirement <em>to result.</em></h2></div>
        <div className="process-grid">
          {processSteps.map((step, index) => <article className="process-step reveal" key={step.title}><span>{String(index + 1).padStart(2, "0")} — 05</span><h3>{step.title}</h3><p>{step.copy}</p></article>)}
        </div>
      </div>
    </section>
  );
}

export function BulkCallout() {
  return (
    <section className="bulk-cta page-gutter" aria-labelledby="bulk-heading">
      <div className="bulk-inner section-wrap">
        <div className="bulk-copy reveal"><span className="eyebrow">For teams, institutions &amp; business</span><h2 className="section-heading" id="bulk-heading">Need custom products in bulk?</h2><p>Whether you need uniforms for a team, organization, institution or business, let's build a solution around your requirements.</p></div>
        <div className="bulk-actions reveal reveal-delay-1">
          <Button asChild size="lg" className="button-primary"><a href="#contact">Request a quote <ArrowRight aria-hidden="true" /></a></Button>
          <Button asChild size="lg" variant="outline" className="button-secondary"><a href={company.socialLinks.whatsapp} target="_blank" rel="noreferrer">Talk on WhatsApp <ArrowUpRight aria-hidden="true" /></a></Button>
        </div>
      </div>
    </section>
  );
}