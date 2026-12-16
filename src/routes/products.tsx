import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/landing/home-page";
import { buildSectionRouteHead } from "@/lib/seo-head";

export const Route = createFileRoute("/products")({
  head: () =>
    buildSectionRouteHead({
      slug: "products",
      name: "Products",
      title: "Products & Uniform Categories | Aselus Enterprise",
      description:
        "Explore corporate, medical, industrial, hotel, security, and school uniforms along with custom polo and round-neck T-shirts manufactured by Aselus.",
    }),
  component: () => <HomePage initialSection="products" />,
});