import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="hero-section" id="home" aria-labelledby="hero-title">
      <div className="hero-grain" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-grid">
        <div className="hero-copy reveal is-visible">
          <span className="eyebrow">A customization &amp; apparel studio</span>
          <h1 className="hero-title" id="hero-title">Customized products.<span>Built for your business.</span></h1>
          <p className="hero-description">From individual customization to large-scale industrial requirements, we create apparel and products designed around your brand.</p>
          <div className="hero-actions">
            <Button asChild size="lg" className="button-primary">
              <a href="#products">Explore our products <ArrowRight aria-hidden="true" /></a>
            </Button>
            <Button asChild size="lg" variant="outline" className="button-secondary">
              <a href="#incartion">Explore Incarnation <ArrowUpRight aria-hidden="true" /></a>
            </Button>
          </div>
          <a className="hero-talk" href="#contact">Talk to us <ArrowRight size={13} aria-hidden="true" /></a>
        </div>
        <div className="hero-visual reveal reveal-delay-2 is-visible">
          <div className="hero-stage-ring hero-stage-ring-a" aria-hidden="true" />
          <div className="hero-stage-ring hero-stage-ring-b" aria-hidden="true" />
          <div className="hero-image-frame">
            <span className="hero-index">01 / 07 — THE COLLECTION</span>
            <img src="/images/aselus-apparel-editorial.webp" alt="Custom polo, blazer, medical scrubs and safety jacket in an apparel studio" fetchPriority="high" />
            <div className="hero-float-label">
              <strong>Made around you</strong>
              <span>One clear identity, from the first piece to the full team.</span>
            </div>
          </div>
          <div className="hero-stage-chip hero-stage-chip-top"><span>01—∞</span><strong>Minimum to bulk</strong></div>
          <div className="hero-stage-chip hero-stage-chip-bottom"><span>ASELUS / FIELD NOTE</span><strong>Built around your brief</strong></div>
          <div className="hero-caption"><span>Designed to represent</span><strong>People · Purpose · Brand</strong></div>
        </div>
      </div>
      <a href="#about" className="hero-scroll"><ArrowDown size={14} aria-hidden="true" /> Scroll to explore</a>
    </section>
  );
}