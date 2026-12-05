import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/site/page-parts";
import { pageMeta } from "@/lib/page-meta";

export const Route = createFileRoute("/privacy")({
  head: () =>
    pageMeta(
      "Privacy policy",
      "TRIOTECH’s privacy policy will describe how enquiry and application information is collected, used and protected.",
    ),
  component: Page,
});
function Page() {
  return (
    <>
      <PageIntro
        eyebrow="PRIVACY POLICY"
        title="Your privacy matters."
        description="TRIOTECH’s privacy policy will describe how enquiry and application information is collected, used and protected."
      />
      <section className="site-container page-body">
        <div className="notice">
          <strong>Policy awaiting review.</strong>
          <br />
          The final privacy policy, retention periods and privacy contact will be published before
          enquiries or student applications open. No enquiry or application forms are active on this
          preview.
        </div>
      </section>
    </>
  );
}
