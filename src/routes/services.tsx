import { createFileRoute } from "@tanstack/react-router";
import { PageIntro, ServiceGrid, ContactBand } from "@/components/site/page-parts";
import { pageMeta } from "@/lib/page-meta";

export const Route = createFileRoute("/services")({
  head: () =>
    pageMeta(
      "Services",
      "Business websites, online stores, custom software and ongoing care. Explore the digital services that can bring your next idea to life.",
    ),
  component: Page,
});
function Page() {
  return (
    <>
      <PageIntro
        eyebrow="SERVICES"
        title="Built for your next step."
        description="Business websites, online stores, custom software and ongoing care. Explore the digital services that can bring your next idea to life."
      />
      <section className="site-container page-body">
        <ServiceGrid />
      </section>
      <ContactBand />
    </>
  );
}
