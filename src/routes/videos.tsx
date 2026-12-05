import { createFileRoute } from "@tanstack/react-router";
import { PageIntro, EmptyCollection, ContactBand } from "@/components/site/page-parts";
import { pageMeta } from "@/lib/page-meta";

export const Route = createFileRoute("/videos")({
  head: () =>
    pageMeta(
      "Video showcase",
      "Company introductions, project walkthroughs and student demos — a closer look at what we build and how we build it.",
    ),
  component: Page,
});
function Page() {
  return (
    <>
      <PageIntro
        eyebrow="VIDEO SHOWCASE"
        title="See the thinking. See the build."
        description="Company introductions, project walkthroughs and student demos — a closer look at what we build and how we build it."
      />
      <EmptyCollection
        kind="VIDEO LIBRARY"
        title="The showcase is taking shape."
        description="Approved company, project and learning videos will appear here. No private or unapproved footage is shared."
      />
      <ContactBand />
    </>
  );
}
