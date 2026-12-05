import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/site/page-parts";
import { pageMeta } from "@/lib/page-meta";

export const Route = createFileRoute("/terms")({
  head: () =>
    pageMeta(
      "Terms",
      "Service and student program terms will set out the scope, responsibilities and expectations for working with TRIOTECH.",
    ),
  component: Page,
});
function Page() {
  return (
    <>
      <PageIntro
        eyebrow="TERMS"
        title="Clear expectations, from the start."
        description="Service and student program terms will set out the scope, responsibilities and expectations for working with TRIOTECH."
      />
      <section className="site-container page-body">
        <div className="notice">
          <strong>Terms awaiting review.</strong>
          <br />
          Final service and training terms, including any payment or refund conditions, need founder
          approval before publication. No fees, stipend or placement commitments are offered on this
          preview.
        </div>
      </section>
    </>
  );
}
