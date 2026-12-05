import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageIntro, ContactBand } from "@/components/site/page-parts";
import { services } from "@/lib/site-content";
import { pageMeta } from "@/lib/page-meta";
export const Route = createFileRoute("/services_/$slug")({
  loader: ({ params }) => {
    const service = services.find((s) => s.slug === params.slug);
    if (!service) throw notFound();
    return { title: service.title, description: service.description, label: service.label };
  },
  head: ({ loaderData }) =>
    pageMeta(
      loaderData?.title ?? "Service unavailable",
      loaderData?.description ?? "Explore TRIOTECH’s digital services.",
    ),
  component: ServicePage,
});
function ServicePage() {
  const service = Route.useLoaderData();
  return (
    <>
      <PageIntro eyebrow={service.label} title={service.title} description={service.description}>
        <Button asChild size="lg">
          <Link to="/contact">
            Discuss your project <ArrowUpRight />
          </Link>
        </Button>
      </PageIntro>
      <ContactBand />
    </>
  );
}
