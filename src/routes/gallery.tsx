import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/landing/home-page";
import { buildSectionRouteHead } from "@/lib/seo-head";

export const Route = createFileRoute("/gallery")({
  head: () =>
    buildSectionRouteHead({
      slug: "gallery",
      name: "Gallery",
      title: "Gallery | Aselus Enterprise Workshop, Products & Events",
      description:
        "Browse photos of Aselus uniforms, our Bhubaneswar stitching workshop, trade exhibitions, and finished client orders.",
    }),
  component: () => <HomePage initialSection="gallery" />,
});