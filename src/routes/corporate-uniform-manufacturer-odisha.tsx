import { createFileRoute } from "@tanstack/react-router";
import { SeoPageTemplate } from "@/components/landing/seo-page-template";
import { getSeoPage } from "@/data/seo-pages";
import { buildSeoRouteHead } from "@/lib/seo-head";

const page = getSeoPage("corporate-uniform-manufacturer-odisha");

export const Route = createFileRoute("/corporate-uniform-manufacturer-odisha")({
  head: () => buildSeoRouteHead(page),
  component: () => <SeoPageTemplate page={page} />,
});
