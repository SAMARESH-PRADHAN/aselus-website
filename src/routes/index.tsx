import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { AboutSection, BulkCallout, CapabilitiesSection, CollectionSection, GallerySection, IncartionSection, LeadershipSection, MissionSection, ProcessSection, WhyAselusSection } from "@/components/landing/business-sections";
import { ContactSection } from "@/components/landing/contact-section";
import { Hero } from "@/components/landing/hero";
import { FloatingWhatsApp, SiteFooter, SiteNav, ScrollToTop } from "@/components/landing/site-nav";

import { DEFAULT_SHARE_IMAGE, SITE_URL } from "@/data/seo-pages";
import { company } from "@/config/company";

const HOME_TITLE = "Uniform & Garment Manufacturer in Bhubaneswar | Aselus";
const HOME_DESCRIPTION =
  "Aselus Enterprise Pvt. Ltd. is a garment and uniform manufacturer in Bhubaneswar, Odisha, crafting corporate, hospital, industrial, hotel, and school uniforms.";

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: company.name,
  url: SITE_URL,
  logo: `${SITE_URL}/images/aselus-logo-black.png`,
  image: DEFAULT_SHARE_IMAGE,
  telephone: company.phone,
  email: company.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: company.address.street,
    addressLocality: "Bhubaneswar",
    addressRegion: "Odisha",
    postalCode: "751020",
    addressCountry: "IN",
  },
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: HOME_TITLE },
      { name: "description", content: HOME_DESCRIPTION },
      { property: "og:title", content: HOME_TITLE },
      { property: "og:description", content: HOME_DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/` },
      { property: "og:image", content: DEFAULT_SHARE_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: HOME_TITLE },
      { name: "twitter:description", content: HOME_DESCRIPTION },
      { name: "twitter:image", content: DEFAULT_SHARE_IMAGE },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(localBusinessSchema),
      },
    ],
  }),
  component: Index,
});

function Index() {
  const cursorRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const revealItems = document.querySelectorAll<HTMLElement>(".reveal:not(.is-visible)");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -4% 0px" });
    revealItems.forEach((item) => observer.observe(item));

    const cursor = cursorRef.current;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (cursor && finePointer) {
      const onMove = (event: PointerEvent) => {
        cursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`;
        cursor.classList.add("is-visible");
        const target = event.target;
        cursor.classList.toggle("is-active", target instanceof Element && Boolean(target.closest("a, button, [role='button']")));
      };
      const onLeave = () => cursor.classList.remove("is-visible");
      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerleave", onLeave);
      return () => {
        observer.disconnect();
        window.removeEventListener("pointermove", onMove);
        document.removeEventListener("pointerleave", onLeave);
      };
    }
    return () => observer.disconnect();
  }, []);

  return (
    <div className="site-shell">
      <SiteNav />
      <main id="main-content">
        <Hero />
        <section className="trust-strip page-gutter" aria-label="Aselus business strengths">
          <div className="trust-grid">
            <div className="trust-item reveal"><span className="trust-number">01</span><div><strong>Customization</strong><span>Designed around your requirements</span></div></div>
            <div className="trust-item reveal reveal-delay-1"><span className="trust-number">02</span><div><strong>Small to bulk orders</strong><span>Flexible quantity support</span></div></div>
            <div className="trust-item reveal reveal-delay-2"><span className="trust-number">03</span><div><strong>Multi-industry</strong><span>Uniform solutions across sectors</span></div></div>
            <div className="trust-item reveal reveal-delay-3"><span className="trust-number">04</span><div><strong>Quality focused</strong><span>Built for professional use</span></div></div>
          </div>
        </section>
        <AboutSection />
        <LeadershipSection />
        <ProcessSection />
        <MissionSection />
        <CapabilitiesSection />
        <CollectionSection />
        <IncartionSection />
        {/* <WhyAselusSection /> */}
        
        
        <GallerySection />
        {/* <ProcessSection /> */}
        <BulkCallout />
        <ContactSection />
      </main>
      <SiteFooter />
      <FloatingWhatsApp />
      <ScrollToTop />
      <span ref={cursorRef} className="custom-cursor" aria-hidden="true" />
    </div>
  );
}
