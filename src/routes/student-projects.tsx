import { createFileRoute } from "@tanstack/react-router";
import { PageIntro, EmptyCollection, ContactBand } from "@/components/site/page-parts";
import { pageMeta } from "@/lib/page-meta";

export const Route = createFileRoute("/student-projects")({
  head: () =>
    pageMeta(
      "Student projects",
      "A gallery for approved student projects, celebrating practical skills, teamwork and thoughtful solutions.",
    ),
  component: Page,
});
function Page() {
  return (
    <>
      <PageIntro
        eyebrow="STUDENT PROJECTS"
        title="Learning, brought to life."
        description="A gallery for approved student projects, celebrating practical skills, teamwork and thoughtful solutions."
      />
      <EmptyCollection
        kind="STUDENT SHOWCASE"
        title="Room for the next generation."
        description="Student work will be shared here only with permission and mentor approval, without private or unnecessary personal information."
      />
      <ContactBand />
    </>
  );
}
