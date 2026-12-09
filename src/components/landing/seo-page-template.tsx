import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FloatingWhatsApp, ScrollToTop, SiteFooter, SiteNav } from "@/components/landing/site-nav";
import { company } from "@/config/company";
import { categories } from "@/data/categories";
import { seoPagesBySlug, type SeoPageData } from "@/data/seo-pages";

export function SeoPageTemplate({ page }: { page: SeoPageData }) {
  const matchedCategories = categories.filter((cat) => page.categoryIds.includes(cat.id));
  const relatedPages = page.relatedSlugs
    .map((slug) => seoPagesBySlug[slug])
    .filter((item): item is SeoPageData => Boolean(item));

  return (
    <div className="site-shell">
      <SiteNav />
      <main id="main-content" className="pt-28 pb-16">
        <section className="page-gutter py-10 md:py-14">
          <div className="section-wrap max-w-4xl">
            <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
              <Link to="/" className="inline-flex items-center gap-1 hover:text-foreground transition-colors">
                <ArrowLeft size={14} aria-hidden="true" />
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-foreground font-medium">{page.h1}</span>
            </nav>

            <span className="eyebrow">{page.eyebrow}</span>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              {page.h1}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {page.intro}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild size="lg" className="button-primary">
                <a
                  href={`${company.socialLinks.whatsapp}?text=${encodeURIComponent(`Hello Aselus, I would like to enquire about ${page.h1}.`)}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle size={18} aria-hidden="true" />
                  WhatsApp {company.phone}
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="button-secondary">
                <a href="/#contact">
                  Send Enquiry <ArrowRight size={16} aria-hidden="true" />
                </a>
              </Button>
            </div>
          </div>
        </section>

        <section className="page-gutter py-8">
          <div className="section-wrap max-w-4xl space-y-5 text-base leading-relaxed text-muted-foreground">
            {page.bodyParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}

            <div className="mt-8 rounded-2xl border border-border/70 bg-card/60 p-6">
              <h2 className="text-xl font-semibold text-foreground">Key Capabilities</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {page.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-foreground/90">
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {matchedCategories.length > 0 && (
          <section className="page-gutter py-10" aria-labelledby="seo-products-heading">
            <div className="section-wrap max-w-5xl">
              <h2 id="seo-products-heading" className="text-2xl font-bold tracking-tight text-foreground">
                Product Range &amp; Uniform Categories
              </h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {matchedCategories.map((category) => (
                  <div
                    key={category.id}
                    className="overflow-hidden rounded-2xl border border-border/70 bg-card/70 shadow-sm"
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-muted">
                      <img
                        src={category.image}
                        alt={category.imageAlt}
                        width={600}
                        height={450}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="p-5">
                      <h3 className="text-lg font-semibold text-foreground">{category.name}</h3>
                      <p className="mt-1.5 text-sm text-muted-foreground">{category.description}</p>
                      {category.subcategories.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {category.subcategories.map((sub) => (
                            <span
                              key={sub.name}
                              className="rounded-full border border-border/80 bg-background/80 px-2.5 py-0.5 text-xs text-foreground/80"
                            >
                              {sub.name}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="page-gutter py-10" aria-labelledby="seo-faq-heading">
          <div className="section-wrap max-w-4xl">
            <h2 id="seo-faq-heading" className="text-2xl font-bold tracking-tight text-foreground">
              Frequently Asked Questions
            </h2>
            <div className="mt-6 space-y-4">
              {page.faqs.map((faq) => (
                <div key={faq.question} className="rounded-xl border border-border/70 bg-card/50 p-5">
                  <h3 className="text-base font-semibold text-foreground">{faq.question}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="page-gutter py-8" aria-labelledby="seo-related-heading">
          <div className="section-wrap max-w-4xl">
            <h2 id="seo-related-heading" className="text-xl font-semibold text-foreground">
              Related Manufacturing Services
            </h2>
            <div className="mt-4 flex flex-wrap gap-3">
              {relatedPages.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/${rel.slug}` as "/corporate-uniform-manufacturer-odisha"}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  {rel.h1}
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              ))}
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                Back to Home
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <FloatingWhatsApp />
      <ScrollToTop />
    </div>
  );
}
