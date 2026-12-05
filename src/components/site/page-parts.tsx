import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { services } from "@/lib/site-content";

export function PageIntro({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <section className="page-intro site-container">
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      <p>{description}</p>
      {children}
    </section>
  );
}
export function ServiceGrid({ preview = false }: { preview?: boolean }) {
  return (
    <div className="service-grid">
      {services.slice(0, preview ? 3 : 6).map((service, index) => (
        <Link
          className="service-card"
          key={service.slug}
          to="/services/$slug"
          params={{ slug: service.slug }}
        >
          <div className="service-card-top">
            <service.icon size={27} strokeWidth={1.5} />
            <span>0{index + 1}</span>
          </div>
          <span className="micro-label">{service.label}</span>
          <h3>{service.title}</h3>
          <p>{service.description}</p>
          <span className="service-link">
            Explore service <ArrowUpRight size={17} />
          </span>
        </Link>
      ))}
    </div>
  );
}
export function ContactBand() {
  return (
    <section className="contact-band">
      <div className="site-container">
        <div>
          <span className="eyebrow">YOUR NEXT CHAPTER</span>
          <h2>
            Great ideas deserve
            <br />a great beginning.
          </h2>
        </div>
        <Button asChild size="lg" variant="hero">
          <Link to="/contact">
            Let’s talk about your project <ArrowUpRight />
          </Link>
        </Button>
      </div>
    </section>
  );
}
export function EmptyCollection({
  title,
  description,
  kind,
}: {
  title: string;
  description: string;
  kind: string;
}) {
  return (
    <div className="collection-empty site-container">
      <span className="micro-label">{kind}</span>
      <h2>{title}</h2>
      <p>{description}</p>
      <Button asChild variant="outline">
        <Link to="/services">
          Explore our services <ArrowRight />
        </Link>
      </Button>
    </div>
  );
}
