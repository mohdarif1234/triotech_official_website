import { createFileRoute } from "@tanstack/react-router";
import { PageIntro, EmptyCollection, ContactBand } from "@/components/site/page-parts";
import { pageMeta } from "@/lib/page-meta";

export const Route = createFileRoute("/work")({
  head: () =>
    pageMeta(
      "Our work",
      "A place for our project case studies, the challenges behind them and the thinking that brings them to life.",
    ),
  component: Page,
});
function Page() {
  return (
    <>
      <PageIntro
        eyebrow="OUR WORK"
        title="Ideas made tangible."
        description="A place for our project case studies, the challenges behind them and the thinking that brings them to life."
      />
      <EmptyCollection
        kind="PROJECT SHOWCASE"
        title="Good work deserves the full story."
        description="Approved project case studies will appear here, with genuine screenshots and the details behind each build."
      />
      <ContactBand />
    </>
  );
}
