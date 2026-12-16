import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/landing/home-page";
import { buildSectionRouteHead } from "@/lib/seo-head";

export const Route = createFileRoute("/contact")({
  head: () =>
    buildSectionRouteHead({
      slug: "contact",
      name: "Contact",
      title: "Contact Aselus | Request a Uniform or Apparel Quote",
      description:
        "Contact Aselus Enterprise Pvt. Ltd. in Pokhariput, Bhubaneswar, Odisha for bulk uniforms, custom apparel quotes, and private label manufacturing.",
    }),
  component: () => <HomePage initialSection="contact" />,
});