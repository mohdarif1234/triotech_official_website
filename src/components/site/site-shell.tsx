import { Link, useLocation } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";

import logoAsset from "@/assets/triotech-orbit-mark.png.asset.json";

const navigation = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/work", label: "Work" },
  { to: "/videos", label: "Videos" },
  { to: "/student-program", label: "Student Program" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = useLocation({ select: (location) => location.pathname });
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    setOpen(false);
  }, [pathname]);
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className="site-header">
        <div className="site-container header-inner">
          <Link to="/" className="wordmark" aria-label="TRIOTECH home">
            <img className="logo-mark" src={logoAsset.url} alt="" />
            <span className="wordmark-text">
              TRIO<span>TECH</span>
              <small>BUILD · LEARN · INNOVATE</small>
            </span>
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                activeProps={{ className: "nav-active" }}
                activeOptions={{ exact: to === "/" }}
              >
                {label}
              </Link>
            ))}
          </nav>
          <Button asChild variant="nav" className="header-quote">
            <Link to="/contact">
              Get a Quote <ArrowUpRight />
            </Link>
          </Button>
          <Button
            ref={menuButton}
            variant="ghost"
            size="icon"
            className="mobile-menu-button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
        {open && (
          <nav
            id="mobile-navigation"
            className="mobile-nav"
            aria-label="Mobile navigation"
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                setOpen(false);
                menuButton.current?.focus();
              }
            }}
          >
            {navigation.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                activeProps={{ className: "nav-active" }}
                activeOptions={{ exact: to === "/" }}
              >
                {label}
                <ArrowUpRight size={16} />
              </Link>
            ))}
            <Button asChild>
              <Link to="/contact">
                Get a Quote <ArrowUpRight />
              </Link>
            </Button>
          </nav>
        )}
      </header>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="footer-top">
          <div>
            <Link to="/" className="wordmark">
              <img className="logo-mark" src={logoAsset.url} alt="" />
              <span className="wordmark-text">
                TRIO<span>TECH</span>
                <small>BUILD · LEARN · INNOVATE</small>
              </span>
            </Link>
            <p>
              Thoughtful technology.
              <br />
              Real-world possibilities.
            </p>
          </div>
          <div className="footer-links">
            <strong>Explore</strong>
            <Link to="/services">Services</Link>
            <Link to="/work">Our work</Link>
            <Link to="/videos">Video showcase</Link>
            <Link to="/how-we-work">How we work</Link>
          </div>
          <div className="footer-links">
            <strong>TRIOTECH</strong>
            <Link to="/about">About us</Link>
            <Link to="/student-program">Student program</Link>
            <Link to="/student-projects">Student projects</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <div className="footer-invitation">
            <span>HAVE SOMETHING IN MIND?</span>
            <Link to="/contact">
              Let’s build it.
              <ArrowUpRight />
            </Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 TRIOTECH. All rights reserved.</span>
          <div>
            <Link to="/privacy">Privacy policy</Link>
            <Link to="/terms">Terms</Link>
          </div>
          <span>Built with purpose.</span>
        </div>
      </div>
    </footer>
  );
}
