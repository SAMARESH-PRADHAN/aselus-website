import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { AboutSection, BulkCallout, CapabilitiesSection, CollectionSection, GallerySection, IncartionSection, LeadershipSection, MissionSection, ProcessSection, WhyAselusSection } from "@/components/landing/business-sections";
import { ContactSection } from "@/components/landing/contact-section";
import { Hero } from "@/components/landing/hero";
import { FloatingWhatsApp, SiteFooter, SiteNav } from "@/components/landing/site-nav";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aselus Enterprise Pvt. Ltd. | Customized Products & Industrial Uniforms" },
      { name: "description", content: "Aselus Enterprise Pvt. Ltd. provides customized apparel, uniforms and product solutions for businesses, institutions and individuals, from minimum quantity orders to bulk requirements." },
      { property: "og:title", content: "Aselus Enterprise Pvt. Ltd. | Customized Products & Industrial Uniforms" },
      { property: "og:description", content: "Customized apparel, uniforms and product solutions for businesses, institutions and individuals—from minimum orders to bulk requirements." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "keywords", content: "customized products, customized apparel, industrial uniform, corporate uniform, medical uniform, hotel uniform, school uniform, customized T-shirt, bulk uniform supplier, Bhubaneswar, Odisha" },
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
      <span ref={cursorRef} className="custom-cursor" aria-hidden="true" />
    </div>
  );
}
