import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { AboutSection, BulkCallout, CapabilitiesSection, CollectionSection, GallerySection, IncartionSection, LeadershipSection, MissionSection, ProcessSection, WhyAselusSection } from "@/components/landing/business-sections";
import { ContactSection } from "@/components/landing/contact-section";
import { Hero } from "@/components/landing/hero";
import { FloatingWhatsApp, SiteFooter, SiteNav, ScrollToTop } from "@/components/landing/site-nav";
import { HomePage } from "@/components/landing/home-page";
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

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Aselus Enterprise",
  url: `${SITE_URL}/`,
};

const siteNavigationSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: [
    {
      "@type": "SiteNavigationElement",
      position: 1,
      name: "About",
      url: `${SITE_URL}/about`,
    },
    {
      "@type": "SiteNavigationElement",
      position: 2,
      name: "Process",
      url: `${SITE_URL}/process`,
    },
    {
      "@type": "SiteNavigationElement",
      position: 3,
      name: "Products",
      url: `${SITE_URL}/products`,
    },
    {
      "@type": "SiteNavigationElement",
      position: 4,
      name: "Gallery",
      url: `${SITE_URL}/gallery`,
    },
    {
      "@type": "SiteNavigationElement",
      position: 5,
      name: "Contact",
      url: `${SITE_URL}/contact`,
    },
  ],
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
      {
        type: "application/ld+json",
        children: JSON.stringify(websiteSchema),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(siteNavigationSchema),
      },
    ],
  }),
  component: () => <HomePage />,
});