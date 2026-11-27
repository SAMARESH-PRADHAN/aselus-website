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
  { id: "workwear", label: "Corporate & hotel" },
  { id: "studio", label: "Custom & workshop" },
] as const;

type GalleryFilter = (typeof galleryFilters)[number]["id"];

const galleryItems = [
  { id: "ASE-01", title: "A range of possibilities", category: "Custom apparel", group: "studio", image: "/images/aselus-apparel-editorial.webp", alt: "Assorted apparel including blazer, medical scrubs, polo shirt and safety jacket", detail: "One apparel partner for a wide range of professional and personal requirements." },
  { id: "ASE-02", title: "Made for healthcare", category: "Medical uniforms", group: "health", image: "/images/aselus-medical-uniform.webp", alt: "Blue healthcare scrubs and a white coat", detail: "Healthcare apparel shaped around practical use, team identity and your brief." },
  { id: "ASE-03", title: "Crafted in every detail", category: "Customization", group: "studio", image: "/images/aselus-customization-studio.webp", alt: "Custom polo shirts, embroidery and fabric swatches", detail: "Explore artwork, color and placement choices for a product that feels personal." },
  { id: "ASE-04", title: "Professional from every angle", category: "Hospitality & corporate", group: "workwear", image: "/images/aselus-hospitality-uniform.webp", alt: "Chef coat, waistcoat and tailored corporate jackets", detail: "Coordinated apparel ideas for service teams, workplaces and hospitality settings." },
  { id: "ASE-05", title: "Schoolwear with a signature", category: "School uniforms", group: "workwear", image: "/images/aselus-school-uniform.webp", alt: "Navy school blazer, pleated skirt, white shirt, tie and trousers", detail: "A unified look for schools and institutions, developed to their requirements." },
  { id: "ASE-06", title: "A confident first impression", category: "Security uniforms", group: "health", image: "/images/aselus-security-uniform.webp", alt: "Professional blue security uniform shirt and navy trousers", detail: "Professional uniform direction for security teams and their day-to-day needs." },
  { id: "ASE-07", title: "Made with care", category: "Workshop & production", group: "studio", image: "/images/aselus-workshop.webp", alt: "A worker carefully guiding blue-trimmed fabric through a sewing machine", detail: "A closer look at the careful work behind a finished apparel piece." },
  { id: "ASE-08", title: "Ready for what's next", category: "Finished products", group: "studio", image: "/images/aselus-finished-products.webp", alt: "Folded custom polo shirts and uniform pieces prepared in packaging", detail: "Finished apparel prepared around the design and quantity in your order." },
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
  return (
    <section className="capabilities-section page-gutter" aria-labelledby="capabilities-heading">
      <div className="section-wrap">
        <div className="capabilities-head reveal">
          <div>
            <span className="eyebrow">What we do</span>
            <h2 id="capabilities-heading" className="section-heading">Built for every industry. <em>Customized for every brand.</em></h2>
          </div>
          <p>One customization partner for the apparel your organization needs every day.</p>
        </div>
        <div className="capability-grid">
          {capabilities.map(({ title, copy, icon: Icon }, index) => (
            <article className={`capability-item reveal reveal-delay-${(index % 3) + 1}`} key={title} onPointerMove={trackCardPointer} onPointerLeave={resetCardPointer}>
              <span className="capability-icon"><Icon size={19} strokeWidth={1.6} aria-hidden="true" /></span>
              <div><h3>{title}</h3><p>{copy}</p></div>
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
  const [shirtTone, setShirtTone] = useState("cobalt");
  const [artworkPosition, setArtworkPosition] = useState("chest");

  return (
    <section className="incartion-section page-gutter" id="incartion" aria-labelledby="incartion-heading">
      <div className="incartion-inner section-wrap">
        <div className="incartion-copy reveal">
          <span className="eyebrow">A sister brand by Aselus</span>
          <p className="brand-transition">Aselus Enterprise <ArrowRight size={13} aria-hidden="true" /> Incartion</p>
          <h2 className="incartion-title" id="incartion-heading">INCARTION</h2>
          <p className="incartion-tagline">Your style. Your design. Your product.</p>
          <p>Incartion is our customization-focused online store, created by Aselus for people who want to make a product their own. Explore apparel, add your artwork or logo, personalize your design and order online.</p>
          <ul className="incartion-steps">
            <li>Choose a product</li><li>Bring your artwork</li><li>Make it yours</li><li>Order online</li>
          </ul>
          <Button asChild size="lg" className="button-primary">
            <a href={company.incartionStoreUrl} target={company.incartionStoreUrl === "#" ? undefined : "_blank"} rel="noreferrer">Shop Incartion <ArrowUpRight aria-hidden="true" /></a>
          </Button>
          <p className="incartion-footnote">Incartion is the online customization brand from {company.shortName}.</p>
        </div>
        <div className="incartion-visual reveal reveal-delay-2">
          <div className="studio-stage" data-shirt-tone={shirtTone} data-artwork-position={artworkPosition}>
            <span className="studio-index">INCARTION / STUDIO 01</span>
            <div className="studio-orbit studio-orbit-one" aria-hidden="true" />
            <div className="studio-orbit studio-orbit-two" aria-hidden="true" />
            <div className="shirt-plinth" aria-hidden="true"><span /><span /><span /></div>
            <svg className="shirt-object" viewBox="0 0 360 400" role="img" aria-label={`Customizable T-shirt preview in ${shirtTone} with artwork at the ${artworkPosition}`}>
              <path className="shirt-body" d="M128 34 94 45 54 120l42 24 22-36v246q62 19 124 0V108l22 36 42-24-40-75-34-11c-8 21-27 32-50 32s-42-11-50-32Z" />
              <path className="shirt-seams" d="m128 34 17 29m87-29-17 29M118 108l-22 36m146-36 22 36m-147-31v241m126-241v241" />
              <path className="shirt-collar" d="M145 63c8 12 20 18 35 18s27-6 35-18" />
              <g className="shirt-art shirt-art-chest"><path d="M234 139h26v26h-26z" /><text x="247" y="157" textAnchor="middle">A</text></g>
              <g className="shirt-art shirt-art-back"><path d="M136 132h88v48h-88z" /><text x="180" y="154" textAnchor="middle">YOUR</text><text x="180" y="169" textAnchor="middle">DESIGN</text></g>
            </svg>
            <div className="studio-callout studio-callout-top"><span>01</span><strong>Make it yours</strong></div>
            <div className="studio-controls">
              <div className="studio-control-row"><span>Fabric tone</span><div className="studio-swatches" aria-label="Choose a shirt color">
                {[{ id: "obsidian", label: "Obsidian" }, { id: "paper", label: "Pure white" }, { id: "cobalt", label: "Cobalt" }, { id: "steel", label: "Heather grey" }].map((tone) => (
                  <Button key={tone.id} className="studio-swatch" data-tone={tone.id} type="button" variant="ghost" aria-label={tone.label} aria-pressed={shirtTone === tone.id} onClick={() => setShirtTone(tone.id)} />
                ))}
              </div></div>
              <div className="studio-control-row"><span>Artwork position</span><div className="studio-position-toggle" role="group" aria-label="Choose artwork position">
                <Button type="button" variant="ghost" aria-pressed={artworkPosition === "chest"} onClick={() => setArtworkPosition("chest")}>Chest crest</Button>
                <Button type="button" variant="ghost" aria-pressed={artworkPosition === "back"} onClick={() => setArtworkPosition("back")}>Back print</Button>
              </div></div>
            </div>
            <div className="studio-callout studio-callout-bottom"><strong>Start with an idea.</strong><span>Wear the result ↗</span></div>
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
        <div className="leader-monogram reveal" role="img" aria-label={`Portrait placeholder for ${company.ownerName}`}>
          <strong>SB</strong><div className="leader-caption"><span>Leadership</span><span>Bhubaneswar, India</span></div>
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
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedImage]);

  const visibleItems = galleryItems.filter((item) => activeFilter === "all" || item.group === activeFilter);

  return (
    <section className="gallery-section page-gutter" id="gallery" aria-labelledby="gallery-heading">
      <div className="section-wrap">
        <div className="gallery-head reveal"><div><span className="eyebrow">The Aselus collection</span><h2 className="section-heading" id="gallery-heading">From ideas to <em>real products.</em></h2></div><p>Apparel, materials and finishing—seen through the lens of a modern customization studio.</p></div>
        <div className="gallery-toolbar reveal" role="group" aria-label="Filter gallery">
          {galleryFilters.map((filter) => <Button key={filter.id} className="gallery-filter" type="button" variant="ghost" aria-pressed={activeFilter === filter.id} onClick={() => setActiveFilter(filter.id)}>{filter.label}</Button>)}
        </div>
        <div className="gallery-grid" aria-live="polite">
          {visibleItems.map((item, index) => (
            <Button className={`gallery-card reveal reveal-delay-${(index % 3) + 1}${item.id === "ASE-01" ? " gallery-card-featured" : ""}${item.id === "ASE-07" ? " gallery-card-wide" : ""}`} variant="ghost" key={item.id} type="button" aria-label={`Inspect ${item.category}: ${item.title}`} onPointerMove={trackCardPointer} onPointerLeave={resetCardPointer} onClick={(event) => { triggerRef.current = event.currentTarget; setSelectedImage(item); }}>
              <img src={item.image} alt={item.alt} loading="lazy" decoding="async" />
              <span className="gallery-index">{item.id}</span>
              <span className="gallery-inspect" aria-hidden="true"><ArrowUpRight size={18} /></span>
              <span className="gallery-label"><span>{item.title}</span><small>{item.category}</small></span>
            </Button>
          ))}
        </div>
      </div>
      {selectedImage ? (
        <div className="lightbox" role="presentation" onClick={(event) => { if (event.target === event.currentTarget) setSelectedImage(null); }}>
          <section className="lightbox-content" role="dialog" aria-modal="true" aria-labelledby="gallery-dialog-title" aria-describedby="gallery-dialog-description">
            <div className="lightbox-visual"><img src={selectedImage.image} alt={selectedImage.alt} /><span>{selectedImage.id} / ASELUS FIELD NOTES</span></div>
            <div className="lightbox-details">
              <Button ref={closeButtonRef} className="lightbox-close" size="icon" variant="outline" aria-label="Close inspection" type="button" onClick={() => setSelectedImage(null)}><X size={18} /></Button>
              <span className="eyebrow">Product study / {selectedImage.category}</span>
              <h3 id="gallery-dialog-title">{selectedImage.title}</h3>
              <p id="gallery-dialog-description">{selectedImage.detail}</p>
              <div className="inspection-notes"><span>YOUR BRIEF</span><p>Color, artwork, placement and quantities can be discussed around your requirements.</p></div>
              <div className="inspection-methods"><span>Customization ideas</span><div><span>Embroidery</span><span>DTF</span><span>Screen print</span></div></div>
              <a className="inspection-cta" href="#contact" onClick={() => setSelectedImage(null)}>Enquire for bulk <ArrowUpRight size={16} aria-hidden="true" /></a>
            </div>
          </div>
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