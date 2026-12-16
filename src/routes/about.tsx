import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/landing/home-page";
import { buildSectionRouteHead } from "@/lib/seo-head";

export const Route = createFileRoute("/about")({
  head: () =>
    buildSectionRouteHead({
      slug: "about",
      name: "About",
      title: "About Aselus | Uniform & Garment Manufacturer in Bhubaneswar",
      description:
        "Learn about Aselus Enterprise Pvt. Ltd., a Bhubaneswar-based customization-focused garment and uniform manufacturer serving businesses and institutions.",
    }),
  component: () => <HomePage initialSection="about" />,
});