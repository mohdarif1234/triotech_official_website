import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Globe,
  Layers,
  ShieldCheck,
  GraduationCap,
  GitBranch,
  Rocket,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ContactBand, ServiceGrid } from "@/components/site/page-parts";
import { pageMeta } from "@/lib/page-meta";
import { workflow } from "@/lib/site-content";
import heroAsset from "@/assets/triotech-structure.png.asset.json";

export const Route = createFileRoute("/")({
  head: () =>
    pageMeta(
      "Digital solutions. Real possibilities.",
      "TRIOTECH builds business websites, e-commerce, custom web applications and automation, alongside supervised project-based student learning.",
    ),
  component: Index,
});
function Index() {
  return (
    <>
      <section className="hero">
        <img className="hero-art" src={heroAsset.url} alt="" fetchPriority="high" />
        <div className="site-container hero-content">
          <span className="eyebrow">BUILD · LEARN · INNOVATE</span>
          <h1>
            We build digital
            <br />
            solutions that move
            <br />
            businesses <em>forward.</em>
          </h1>
          <p>
            From your first website to your next big idea, we turn complex challenges into
            thoughtful digital experiences.
          </p>
          <div className="hero-actions">
            <Button asChild variant="hero" size="lg">
              <Link to="/work">
                Explore Our Work <ArrowUpRight />
              </Link>
            </Button>
            <Button asChild variant="heroOutline" size="lg">
              <Link to="/contact">
                Discuss Your Project <ArrowRight />
              </Link>
            </Button>
          </div>
          <div className="hero-note">
            <ShieldCheck size={14} />
            <span>Built with purpose. Designed for the real world.</span>
          </div>
        </div>
      </section>
      <section className="capabilities" aria-label="Capabilities">
        <div className="site-container capabilities-inner">
          <span className="capabilities-label">
            FROM IDEA TO IMPACT
            <br />
            OUR CORE CAPABILITIES
          </span>
          <span className="capability">
            <Globe />
            Websites & E-commerce
          </span>
          <span className="capability">
            <Code2 />
            Custom Web Applications
          </span>
          <span className="capability">
            <Layers />
            Automation & Integrations
          </span>
          <span className="capability">
            <GraduationCap />
            Project-based Learning
          </span>
        </div>
      </section>
      <section className="section site-container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">WHAT WE DO</span>
            <h2>
              Your ambition.
              <br />
              Our engineering.
            </h2>
          </div>
          <p>
            Digital solutions that do more than look good.
            <br />
            Built around your business, your people and your next step.
          </p>
        </div>
        <ServiceGrid preview />
        <div className="mt-7 flex justify-center">
          <Link to="/services" className="text-link">
            Explore all services <ArrowRight size={16} />
          </Link>
        </div>
      </section>
      <section className="section section-muted">
        <div className="site-container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">HOW WE WORK</span>
              <h2>A clear path from idea to launch.</h2>
            </div>
            <Link to="/how-we-work" className="text-link">
              Our process <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="process-grid">
            {workflow.map((step, index) => (
              <div className="process-step" key={step}>
                <span>0{index + 1}</span>
                <h3>{step}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section site-container student-preview">
        <div>
          <span className="eyebrow">THE NEXT GENERATION OF BUILDERS</span>
          <h2>
            Learn by building
            <br />
            real-world projects.
          </h2>
          <p>
            Curiosity is a great starting point. Bring it into practice through project-based
            learning, teamwork and mentor review.
          </p>
          <Button asChild variant="outline">
            <Link to="/student-program">
              Explore the student program <ArrowUpRight />
            </Link>
          </Button>
        </div>
        <div className="learning-list">
          <div>
            <Code2 size={21} />
            Build practical skills<span>01</span>
          </div>
          <div>
            <GitBranch size={21} />
            Collaborate on projects<span>02</span>
          </div>
          <div>
            <Rocket size={21} />
            Turn learning into a portfolio<span>03</span>
          </div>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
