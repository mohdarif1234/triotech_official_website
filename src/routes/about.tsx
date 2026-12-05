import { createFileRoute } from "@tanstack/react-router";
import { PageIntro, ContactBand } from "@/components/site/page-parts";
import { founders } from "@/lib/site-content";
import { pageMeta } from "@/lib/page-meta";

export const Route = createFileRoute("/about")({
  head: () =>
    pageMeta(
      "About TRIOTECH",
      "We bring software services and project-based student learning together under one idea: build, learn and innovate.",
    ),
  component: Page,
});
function Page() {
  return (
    <>
      <PageIntro
        eyebrow="ABOUT TRIOTECH"
        title="A shared vision. Three founders."
        description="We bring software services and project-based student learning together under one idea: build, learn and innovate."
      />
      <section className="site-container page-body">
        <span className="eyebrow">THE FOUNDERS</span>
        <div className="founder-grid mt-8">
          {founders.map((name, index) => (
            <div className="founder" key={name}>
              <span>0{index + 1}</span>
              <h3>{name}</h3>
              <p>Co-founder · TRIOTECH</p>
            </div>
          ))}
        </div>
      </section>
      <ContactBand />
    </>
  );
}
