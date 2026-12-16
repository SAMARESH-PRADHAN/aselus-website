import { useEffect, useRef } from "react";
import {
  AboutSection,
  BulkCallout,
  CapabilitiesSection,
  CollectionSection,
  GallerySection,
  IncartionSection,
  LeadershipSection,
  MissionSection,
  ProcessSection,
} from "@/components/landing/business-sections";
import { ContactSection } from "@/components/landing/contact-section";
import { Hero } from "@/components/landing/hero";
import { FloatingWhatsApp, ScrollToTop, SiteFooter, SiteNav } from "@/components/landing/site-nav";

export type LandingSectionId = "home" | "about" | "process" | "products" | "gallery" | "contact";

export function HomePage({ initialSection }: { initialSection?: LandingSectionId }) {
  const cursorRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!initialSection) return;
    if (initialSection === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const target = document.getElementById(initialSection);
    if (target) {
      requestAnimationFrame(() => {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  }, [initialSection]);

  useEffect(() => {
    const revealItems = document.querySelectorAll<HTMLElement>(".reveal:not(.is-visible)");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -4% 0px" },
    );
    revealItems.forEach((item) => observer.observe(item));

    const cursor = cursorRef.current;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (cursor && finePointer) {
      const onMove = (event: PointerEvent) => {
        cursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`;
        cursor.classList.add("is-visible");
        const target = event.target;
        cursor.classList.toggle(
          "is-active",
          target instanceof Element && Boolean(target.closest("a, button, [role='button']")),
        );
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
            <div className="trust-item reveal">
              <span className="trust-number">01</span>
              <div>
                <strong>Customization</strong>
                <span>Designed around your requirements</span>
              </div>
            </div>
            <div className="trust-item reveal reveal-delay-1">
              <span className="trust-number">02</span>
              <div>
                <strong>Small to bulk orders</strong>
                <span>Flexible quantity support</span>
              </div>
            </div>
            <div className="trust-item reveal reveal-delay-2">
              <span className="trust-number">03</span>
              <div>
                <strong>Multi-industry</strong>
                <span>Uniform solutions across sectors</span>
              </div>
            </div>
            <div className="trust-item reveal reveal-delay-3">
              <span className="trust-number">04</span>
              <div>
                <strong>Quality focused</strong>
                <span>Built for professional use</span>
              </div>
            </div>
          </div>
        </section>
        <AboutSection />
        <LeadershipSection />
        <ProcessSection />
        <MissionSection />
        <CapabilitiesSection />
        <CollectionSection />
        <IncartionSection />
        <GallerySection />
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