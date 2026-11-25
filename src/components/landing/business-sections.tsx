import { useEffect, useRef, useState } from "react";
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

const galleryItems = [
  { title: "A range of possibilities", category: "Custom apparel", image: "/images/aselus-apparel-editorial.webp", alt: "Assorted apparel including blazer, medical scrubs, polo shirt and safety jacket" },
  { title: "Made for healthcare", category: "Medical uniforms", image: "/images/aselus-medical-uniform.webp", alt: "Blue healthcare scrubs and a white coat" },
  { title: "Crafted in every detail", category: "Customization", image: "/images/aselus-customization-studio.webp", alt: "Custom polo shirts, embroidery and fabric swatches" },
  { title: "Professional from every angle", category: "Hospitality & corporate", image: "/images/aselus-hospitality-uniform.webp", alt: "Chef coat, waistcoat and tailored corporate jackets" },
  { title: "Schoolwear with a signature", category: "School uniforms", image: "/images/aselus-school-uniform.webp", alt: "Navy school blazer, pleated skirt, white shirt, tie and trousers" },
  { title: "A confident first impression", category: "Security uniforms", image: "/images/aselus-security-uniform.webp", alt: "Professional blue security uniform shirt and navy trousers" },
  { title: "Made with care", category: "Workshop & production", image: "/images/aselus-workshop.webp", alt: "A worker carefully guiding blue-trimmed fabric through a sewing machine" },
  { title: "Ready for what's next", category: "Finished products", image: "/images/aselus-finished-products.webp", alt: "Folded custom polo shirts and uniform pieces prepared in packaging" },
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
            <article className={`capability-item reveal reveal-delay-${(index % 3) + 1}`} key={title}>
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
                onClick={() => setActiveIndex(index)}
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
              <div className="subcategory-list">
                {category.subcategories.map((item) => <span className="subcategory" key={item}>{item}</span>)}
              </div>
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
          <div className="incartion-photo"><img src="/images/aselus-finished-products.webp" alt="Personalized apparel prepared as finished products" loading="lazy" decoding="async" /></div>
          <div className="floating-note"><strong>Start with an idea.</strong><span>Bring your design, artwork or logo into the process.</span></div>
          <div className="floating-note-bottom">Wear the result ↗</div>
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
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!selectedImage) {
      triggerRef.current?.focus();
      triggerRef.current = null;
      return;
    }
    closeButtonRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedImage(null);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [selectedImage]);

  return (
    <section className="gallery-section page-gutter" id="gallery" aria-labelledby="gallery-heading">
      <div className="section-wrap">
        <div className="gallery-head reveal"><div><span className="eyebrow">Gallery</span><h2 className="section-heading" id="gallery-heading">From ideas to <em>real products.</em></h2></div><p>A look at the apparel, materials and finishing that inspire the Aselus collection.</p></div>
        <div className="gallery-grid">
          {galleryItems.map((item, index) => (
            <Button className={`gallery-card reveal reveal-delay-${(index % 3) + 1}`} variant="ghost" key={item.title} type="button" aria-label={`View ${item.category}: ${item.title}`} onClick={(event) => { triggerRef.current = event.currentTarget; setSelectedImage(item); }}>
              <img src={item.image} alt={item.alt} loading="lazy" decoding="async" />
              <span className="gallery-label"><span>{item.title}</span><small>{item.category}</small></span>
            </Button>
          ))}
        </div>
      </div>
      {selectedImage ? (
        <div className="lightbox" role="presentation" onClick={(event) => { if (event.target === event.currentTarget) setSelectedImage(null); }}>
          <div className="lightbox-content" role="dialog" aria-modal="true" aria-label={`${selectedImage.category} image`}>
            <Button ref={closeButtonRef} className="lightbox-close" size="icon" variant="outline" aria-label="Close image" type="button" onClick={() => setSelectedImage(null)}><X size={18} /></Button>
            <img src={selectedImage.image} alt={selectedImage.alt} />
            <div className="lightbox-caption"><strong>{selectedImage.title}</strong><span>{selectedImage.category}</span></div>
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