import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageIntro } from "@/components/site/page-parts";
import { pageMeta } from "@/lib/page-meta";

export const Route = createFileRoute("/contact")({
  head: () =>
    pageMeta(
      "Contact",
      "A new website, a custom application or a workflow that could work better — every project starts with understanding what you need.",
    ),
  component: Page,
});
function Page() {
  return (
    <>
      <PageIntro
        eyebrow="CONTACT"
        title="Let’s start with your idea."
        description="A new website, a custom application or a workflow that could work better — every project starts with understanding what you need."
      />
      <section className="site-container page-body">
        <div className="notice">
          Enquiries are not open on this preview yet. Contact details and the project enquiry form
          will be added once confirmed.
        </div>
        <Button asChild variant="outline" className="mt-6">
          <Link to="/services">
            Explore service options <ArrowRight />
          </Link>
        </Button>
      </section>
    </>
  );
}
