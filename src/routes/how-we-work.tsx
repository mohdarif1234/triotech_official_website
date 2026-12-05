import { createFileRoute } from "@tanstack/react-router";
import { PageIntro, ContactBand } from "@/components/site/page-parts";
import { workflow } from "@/lib/site-content";
import { pageMeta } from "@/lib/page-meta";

export const Route = createFileRoute("/how-we-work")({
  head: () =>
    pageMeta(
      "How we work",
      "A thoughtful process keeps your goals in focus, from the first conversation through development, testing and ongoing care.",
    ),
  component: Page,
});
function Page() {
  return (
    <>
      <PageIntro
        eyebrow="HOW WE WORK"
        title="A clear path from idea to launch."
        description="A thoughtful process keeps your goals in focus, from the first conversation through development, testing and ongoing care."
      />
      <section className="site-container page-body">
        <div className="process-grid">
          {workflow.map((step, index) => (
            <div className="process-step" key={step}>
              <span>0{index + 1}</span>
              <h3>{step}</h3>
            </div>
          ))}
        </div>
      </section>
      <ContactBand />
    </>
  );
}
