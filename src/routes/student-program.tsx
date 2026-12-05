import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Code2, GitBranch, GraduationCap, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageIntro, ContactBand } from "@/components/site/page-parts";
import { pageMeta } from "@/lib/page-meta";

export const Route = createFileRoute("/student-program")({
  head: () =>
    pageMeta(
      "Student program",
      "A supervised, project-based learning initiative focused on practical skills, collaboration and mentor review.",
    ),
  component: Page,
});
function Page() {
  return (
    <>
      <PageIntro
        eyebrow="STUDENT PROGRAM"
        title="Learn by building real-world projects."
        description="A supervised, project-based learning initiative focused on practical skills, collaboration and mentor review."
      />
      <section className="site-container page-body">
        <div className="learning-list">
          <div>
            <Code2 />
            Build your fundamentals
          </div>
          <div>
            <GitBranch />
            Practice through teamwork
          </div>
          <div>
            <GraduationCap />
            Learn from mentor review
          </div>
          <div>
            <Rocket />
            Share approved project work
          </div>
        </div>
        <p className="notice">
          Program duration, eligibility, fees and application dates are not yet announced.
          Participation does not guarantee a job or placement.
        </p>
        <Button asChild variant="outline" className="mt-6">
          <Link to="/student-projects">
            Student project gallery <ArrowUpRight />
          </Link>
        </Button>
      </section>
      <ContactBand />
    </>
  );
}
