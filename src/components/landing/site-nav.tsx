import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUp, ArrowUpRight, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { company } from "@/config/company";
import { categories } from "@/data/categories";

const categoryRouteMap: Record<string, string> = {
  medical: "/hospital-uniform-manufacturer-odisha",
  corporate: "/corporate-uniform-manufacturer-odisha",
  industrial: "/industrial-uniform-manufacturer-odisha",
  hotel: "/hotel-uniform-manufacturer-odisha",
  security: "/security-uniform-manufacturer-odisha",
  school: "/school-uniform-manufacturer-odisha",
  tshirts: "/t-shirt-manufacturer-odisha",
};

const links = [
  { label: "Home", id: "home", to: "/" },
  { label: "About", id: "about", to: "/about" },
  { label: "Process", id: "process", to: "/process" },
  { label: "Mission & Vision", id: "mission", href: "/#mission" },
  { label: "Products", id: "products", to: "/products" },
  { label: "Incarnation", id: "incartion", href: "/#incartion" },
  { label: "Gallery", id: "gallery", to: "/gallery" },
  { label: "Contact", id: "contact", to: "/contact" },
] as const;

export function SiteNav() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
        const sections = links
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => section !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: [0, 0.15, 0.35, 0.6] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`site-nav${isScrolled ? " is-scrolled" : ""}`}>
      <div className="nav-inner">
        <a className="brand-mark" href="/#home" onClick={closeMenu} aria-label="Aselus home">
          <img
            src={isScrolled ? "/images/aselus-logo-black.png" : "/images/aselus-logo-white.png"}
            alt="Aselus Enterprise Logo"
            width={40}
            height={40}
            className="brand-logo-img"
          />
          <span className="brand-wordmark">
            <strong>{company.shortName}</strong>
            <small>ENTERPRISE PVT. LTD.</small>
          </span>
        </a>
               <nav id="mobile-navigation" className={`nav-links${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
          {links.map((item) =>
            "to" in item ? (
              <Link
                key={item.id}
                to={item.to}
                className={activeSection === item.id ? "is-active" : ""}
                aria-current={activeSection === item.id ? "location" : undefined}
                onClick={() => {
                  closeMenu();
                  if (item.id === "home") {
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  } else {
                    document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }
                }}
              >
                {item.label}
              </Link>
            ) : (
              <a
                key={item.id}
                className={activeSection === item.id ? "is-active" : ""}
                href={item.href}
                aria-current={activeSection === item.id ? "location" : undefined}
                onClick={closeMenu}
              >
                {item.label}
              </a>
            ),
          )}
          <a className="nav-store" href="/#incartion" onClick={closeMenu}>
            Explore Incarnation <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </nav>
        <Button
          className="nav-toggle"
          variant="ghost"
          size="icon"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </Button>
      </div>
    </header>
  );
}

export function FloatingWhatsApp() {
  return (
    <a
      className="whatsapp-float"
      href={company.socialLinks.whatsapp}
      target="_blank"
      rel="noreferrer"
      aria-label={`Chat with Aselus on WhatsApp at ${company.phone}`}
      title="Chat with us"
    >
      <svg aria-hidden="true" viewBox="0 0 32 32" width="23" height="23" fill="currentColor">
        <path d="M16.02 3.2A12.65 12.65 0 0 0 5.1 22.23L3.37 28.55l6.47-1.69a12.63 12.63 0 1 0 6.18-23.66Zm0 22.98c-1.86 0-3.68-.5-5.28-1.46l-.38-.23-3.84 1 1.03-3.74-.25-.39a10.33 10.33 0 1 1 8.72 4.82Zm5.67-7.75c-.31-.16-1.85-.91-2.14-1.01-.29-.11-.5-.16-.71.16-.21.31-.81 1.01-.99 1.22-.18.21-.37.23-.68.08-.31-.16-1.31-.49-2.49-1.54-.92-.82-1.54-1.83-1.72-2.14-.18-.31-.02-.48.13-.64.14-.13.31-.36.47-.54.16-.18.21-.31.31-.52.11-.21.05-.39-.03-.55-.08-.16-.71-1.72-.97-2.35-.25-.62-.51-.54-.71-.55h-.6c-.21 0-.55.08-.84.39-.29.31-1.1 1.07-1.1 2.61s1.13 3.03 1.29 3.24c.16.21 2.22 3.39 5.37 4.75.75.32 1.34.52 1.8.66.76.24 1.45.2 1.99.12.61-.09 1.85-.76 2.11-1.49.26-.73.26-1.36.18-1.49-.08-.13-.29-.21-.6-.36Z" />
      </svg>
    </a>
  );
}
export function ScrollToTop() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
      setVisible(window.scrollY > 400);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const circumference = 2 * Math.PI * 20; // ring radius = 20

  return (
    <button
      type="button"
      className={`scroll-top${visible ? " is-visible" : ""}`}
      aria-label="Scroll back to top"
      title="Back to top"
      tabIndex={visible ? 0 : -1}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      <svg className="scroll-top-ring" viewBox="0 0 48 48" aria-hidden="true">
        <circle className="scroll-top-track" cx="24" cy="24" r="20" />
        <circle
          className="scroll-top-progress"
          cx="24"
          cy="24"
          r="20"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - progress)}
        />
      </svg>
      <ArrowUp className="scroll-top-arrow" size={18} aria-hidden="true" />
    </button>
  );
}
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main page-gutter section-wrap">
        <div className="footer-about">
          <a className="brand-mark" href="/#home" aria-label="Aselus home">
            <img
              src="/images/aselus-logo-white.png"
              alt="Aselus Enterprise Logo"
              width={40}
              height={40}
              loading="lazy"
              className="brand-logo-img brand-logo-footer"
            />
            <span className="brand-wordmark"><strong>{company.shortName}</strong><small>ENTERPRISE PVT. LTD.</small></span>
          </a>
          <p>Customized apparel and professional uniform solutions, thoughtfully made for teams, businesses and institutions.</p>
        </div>
        <div className="footer-column">
          <h2>Explore Aselus</h2>
          <ul>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/process">Process</Link></li>
            <li><Link to="/products">Products</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>
        <div className="footer-column">
          <h2>Products</h2>
          <ul>
            {categories.map((category) => (
              <li key={category.id}>
                <Link to={(categoryRouteMap[category.id] ?? "/#products") as "/corporate-uniform-manufacturer-odisha"}>
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="footer-column">
          <h2>Explore</h2>
          <ul>
            {company.incartionStoreUrl !== "#" && (
              <li>
                <a href={company.incartionStoreUrl} target="_blank" rel="noreferrer">
                  Incarnation Online Store <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </li>
            )}
            <li><Link to="/bulk-uniform-supplier-odisha">Bulk Uniform Supplier</Link></li>
            <li><Link to="/custom-clothing-manufacturer-odisha">Custom Clothing</Link></li>
            <li><Link to="/private-label-clothing-manufacturer-india">Private Label &amp; OEM</Link></li>
            <li><Link to="/contact">Request a Quote</Link></li>
          </ul>
        </div>
      </div>
      <div className="footer-legal page-gutter section-wrap">
        <span>© 2026 {company.name} All Rights Reserved.</span>
        <span>Designed &amp; Developed by <a href="/#contact">Blackmoon AI &amp; Tech Labs , BHUBANESWAR</a></span>
      </div>
    </footer>
  );
}