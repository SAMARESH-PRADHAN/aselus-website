import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/landing/home-page";
import { buildSectionRouteHead } from "@/lib/seo-head";

export const Route = createFileRoute("/process")({
  head: () =>
    buildSectionRouteHead({
      slug: "process",
      name: "Process",
      title: "Our Process | Aselus Enterprise Pvt. Ltd.",
      description:
        "See Aselus Enterprise's 8-step garment manufacturing process from requirement gathering, design approval, fabric selection, stitching, and quality check to delivery.",
    }),
  component: () => <HomePage initialSection="process" />,
});