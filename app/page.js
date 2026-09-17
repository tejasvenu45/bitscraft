"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  AudioLines,
  Cable,
  Camera,
  ChevronRight,
  LockKeyhole,
  Mail,
  MapPin,
  Menu,
  Network,
  Phone,
  RadioTower,
  ShieldCheck,
  X,
} from "lucide-react";

const services = [
  {
    number: "01",
    icon: Cable,
    title: "Structured cabling",
    detail: "A stronger foundation for every connection.",
    description:
      "Designed and installed copper and fiber networks built for dependable performance today and easy expansion tomorrow.",
    tags: ["Copper", "Fiber", "Network backbone"],
  },
  {
    number: "02",
    icon: Camera,
    title: "CCTV surveillance",
    detail: "Visibility where it matters most.",
    description:
      "Complete surveillance systems, from camera planning and installation to configuration and monitoring readiness.",
    tags: ["Installation", "Configuration", "Monitoring"],
  },
  {
    number: "03",
    icon: LockKeyhole,
    title: "Access control",
    detail: "The right access, on your terms.",
    description:
      "Secure entry management solutions that help protect people, assets, and sensitive business spaces.",
    tags: ["Secure entry", "Integration", "Management"],
  },
  {
    number: "04",
    icon: RadioTower,
    title: "Telephone & EPABX",
    detail: "Communication that keeps work moving.",
    description:
      "Enterprise telephony and EPABX infrastructure designed to make everyday communication reliable and effortless.",
    tags: ["Enterprise telephony", "EPABX", "Support"],
  },
];

const featuredServices = [
  {
    number: "05",
    icon: AudioLines,
    title: "AV surveillance",
    detail: "A clearer view of every critical space.",
    description: "Integrated audio-visual monitoring environments that bring security feeds and essential information together for confident oversight.",
    image: "/images/av-surveillance.webp",
    alt: "Professional surveillance control room with video monitoring displays",
    tags: ["AV integration", "Monitoring", "Control rooms"],
  },
  {
    number: "06",
    icon: Network,
    title: "Network switches",
    detail: "Reliable traffic. Room to grow.",
    description: "Carefully selected and configured switching infrastructure that keeps devices, teams, and business systems connected.",
    image: "/images/network-switches.webp",
    alt: "Enterprise network switches with neatly connected patch cables",
    tags: ["Switching", "Connectivity", "Scalability"],
  },
];

const clients = [
  { name: "ISTRAC", logo: "/images/clients/isro.svg", logoAlt: "ISRO logo", group: "ISRO" },
  { name: "URSC", logo: "/images/clients/isro.svg", logoAlt: "ISRO logo", group: "ISRO" },
  { name: "HSFC", logo: "/images/clients/hsfc.png", logoAlt: "HSFC ISRO logo", group: "ISRO" },
  { name: "BEL", logo: "/images/clients/bel.jpg", logoAlt: "Bharat Electronics logo" },
  { name: "Syngene" },
  { name: "OMEGA Healthcare" },
  { name: "KPA", subtitle: "Karnataka Police Academy" },
  { name: "L&T", logo: "/images/clients/lt.svg", logoAlt: "Larsen & Toubro logo" },
  { name: "KPCL", subtitle: "Karnataka Power Corporation Limited" },
  { name: "GITAM College" },
];

const steps = [
  { number: "01", title: "Understand", text: "We listen to your site, operational needs, and growth plans." },
  { number: "02", title: "Design", text: "We shape a practical solution around performance and security." },
  { number: "03", title: "Deliver", text: "Our team installs, configures, and commissions the system." },
  { number: "04", title: "Support", text: "Responsive technical support keeps your infrastructure dependable." },
];

function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.classList.add("is-visible");
          observer.unobserve(node);
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

function Logo({ light = true }) {
  return (
    <a href="#top" className={`brand ${light ? "brand-light" : "brand-dark"}`} aria-label="BITSCRAFT home">
      <img className="brand-mark" src="/images/bitscraft-symbol.svg" alt="" width="49" height="31" />
      <span className="brand-type"><span className="brand-name">BITSCRAFT</span><span className="brand-tagline">Synchronizing Human-and-Network</span></span>
    </a>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event) => event.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const close = () => setMenuOpen(false);

  return (
    <header className={`site-header ${scrolled || menuOpen ? "is-scrolled" : ""}`}>
      <div className="container-wide header-inner">
        <Logo />
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#services">Solutions</a>
          <a href="#approach">Our approach</a>
          <a href="#clients">Clients</a>
        </nav>
        <a className="header-cta" href="#contact">Let&apos;s talk <ArrowUpRight size={16} strokeWidth={2} /></a>
        <button
          className="menu-button"
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      <nav id="mobile-menu" className={`mobile-nav ${menuOpen ? "mobile-nav-open" : ""}`} aria-label="Mobile navigation">
        <a href="#about" onClick={close}>About <ArrowUpRight size={18} /></a>
        <a href="#services" onClick={close}>Solutions <ArrowUpRight size={18} /></a>
        <a href="#approach" onClick={close}>Our approach <ArrowUpRight size={18} /></a>
        <a href="#clients" onClick={close}>Clients <ArrowUpRight size={18} /></a>
        <a href="#contact" onClick={close}>Contact <ArrowUpRight size={18} /></a>
      </nav>
    </header>
  );
}

function Eyebrow({ children, light = false }) {
  return <p className={`eyebrow ${light ? "eyebrow-light" : ""}`}><span className="eyebrow-line" />{children}</p>;
}

export default function Home() {
  return (
    <main id="top">
      <Header />

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-image" role="img" aria-label="Modern network infrastructure and server racks" />
        <div className="hero-overlay" />
        <div className="hero-grid" aria-hidden="true" />
        <div className="container-wide hero-content">
          <div className="hero-copy">
            <div className="hero-kicker"><span className="pulse-dot" /> IT INFRASTRUCTURE & SECURITY SOLUTIONS</div>
            <h1 id="hero-title">Infrastructure<br />that moves<br /><em>you forward.</em></h1>
            <p>Connecting people, places, and possibilities through dependable technology built for the real world.</p>
            <div className="hero-actions">
              <a href="#services" className="button button-primary">Explore solutions <ArrowUpRight size={18} /></a>
              <a href="#contact" className="button button-ghost">Start a conversation <ArrowRight size={18} /></a>
            </div>
          </div>
          <div className="hero-side-note" aria-hidden="true"><span>BUILT WITH PURPOSE</span><span className="hero-side-line" /> <span>01 / 04</span></div>
        </div>
        <a className="hero-scroll" href="#about" aria-label="Scroll to about section"><span>SCROLL TO EXPLORE</span><ArrowDownRight size={18} /></a>
        <div className="hero-index" aria-hidden="true">BC / 001</div>
      </section>

      <section id="about" className="about-section section-pad">
        <div className="container-wide about-grid">
          <Reveal className="about-left">
            <Eyebrow>WHO WE ARE</Eyebrow>
            <h2>Built on trust.<br /><span>Engineered for what&apos;s next.</span></h2>
          </Reveal>
          <Reveal className="about-right" delay={100}>
            <p className="lead">BITSCRAFT brings clarity and confidence to complex infrastructure projects.</p>
            <p>From structured cabling to intelligent security and business communications, we plan, install, and support systems that work together beautifully. Our team focuses on reliable delivery, thoughtful detail, and solutions made to grow with you.</p>
            <a href="#approach" className="text-link">Discover our approach <ArrowUpRight size={17} /></a>
          </Reveal>
        </div>
        <div className="container-wide value-strip">
          <div><span className="value-icon"><Network size={20} /></span><span>End-to-end execution</span></div>
          <div><span className="value-icon"><ShieldCheck size={20} /></span><span>Quality-led installation</span></div>
          <div><span className="value-icon"><RadioTower size={20} /></span><span>Responsive on-site support</span></div>
        </div>
      </section>

      <section id="services" className="services-section section-pad">
        <div className="container-wide">
          <Reveal className="section-heading services-heading">
            <div><Eyebrow light>WHAT WE DO</Eyebrow><h2>Every connection<br /><em>counts.</em></h2></div>
            <p>Six essential disciplines. One dependable partner for the infrastructure that keeps your organisation moving.</p>
          </Reveal>
          <div className="services-grid">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Reveal key={service.number} delay={index * 70}>
                  <article className="service-card">
                    <div className="service-top"><span>{service.number} / 06</span><ArrowUpRight size={19} /></div>
                    <div className="service-icon"><Icon size={31} strokeWidth={1.5} /></div>
                    <h3>{service.title}</h3>
                    <p className="service-detail">{service.detail}</p>
                    <p className="service-description">{service.description}</p>
                    <div className="service-tags">{service.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  </article>
                </Reveal>
              );
            })}
          </div>
          <div className="feature-grid">
            {featuredServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <Reveal key={service.number} delay={index * 100}>
                  <article className="feature-card">
                    <div className="feature-image-wrap"><img src={service.image} alt={service.alt} loading="lazy" /></div>
                    <div className="feature-content">
                      <div className="service-top"><span>{service.number} / 06</span><Icon size={23} strokeWidth={1.5} /></div>
                      <h3>{service.title}</h3>
                      <p className="feature-detail">{service.detail}</p>
                      <p className="feature-description">{service.description}</p>
                      <div className="service-tags">{service.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="statement-section">
        <div className="container-wide statement-inner">
          <Reveal><span className="statement-symbol"><Network size={31} strokeWidth={1.4} /></span></Reveal>
          <Reveal delay={80}><p>Great infrastructure is felt in <em>everything</em> it makes possible.</p></Reveal>
          <Reveal delay={160}><a href="#contact" aria-label="Contact BITSCRAFT"><ArrowUpRight size={27} /></a></Reveal>
        </div>
      </section>

      <section id="approach" className="approach-section section-pad">
        <div className="container-wide approach-layout">
          <Reveal className="approach-intro">
            <Eyebrow>HOW WE WORK</Eyebrow>
            <h2>From first plan<br />to final <span>connection.</span></h2>
            <p>Our process is straightforward and accountable. We stay close to the details, from the first conversation through commissioning and beyond.</p>
            <div className="approach-accent" aria-hidden="true"><span /><span /><span /><span /></div>
          </Reveal>
          <div className="steps">
            {steps.map((step, index) => (
              <Reveal key={step.number} delay={index * 70}>
                <div className="step-row"><span className="step-number">{step.number}</span><div><h3>{step.title}</h3><p>{step.text}</p></div><ChevronRight size={20} /></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="clients" className="clients-section section-pad">
        <div className="container-wide">
          <Reveal className="clients-top"><div><Eyebrow light>PEOPLE WE WORK WITH</Eyebrow><h2>Trusted across<br /><em>ambitious teams.</em></h2></div><p>Supporting organisations where dependable infrastructure matters every day.</p></Reveal>
          <div className="client-marquee" aria-label="BITSCRAFT clients">
            <div className="client-track">
              {[0, 1].map((copy) => (
                <div className="client-set" key={copy} aria-hidden={copy === 1 ? "true" : undefined}>
                  {clients.map((client) => (
                    <div className="client-card" key={`${copy}-${client.name}`}>
                      <div className="client-logo-area">
                        {client.logo ? <img src={client.logo} alt={copy === 1 ? "" : client.logoAlt} loading="lazy" /> : <span className="client-wordmark">{client.name}</span>}
                      </div>
                      <div className="client-caption"><span>{client.name}</span>{client.group || client.subtitle ? <small>{client.group || client.subtitle}</small> : null}</div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <Reveal className="clients-footnote">Client names supplied by BITSCRAFT. Logos shown where a matching public mark could be verified.</Reveal>
        </div>
      </section>

      <section id="contact" className="contact-section">
        <div className="container-wide contact-layout">
          <Reveal className="contact-main">
            <Eyebrow>LET&apos;S BUILD BETTER</Eyebrow>
            <h2>Ready for a stronger<br /><em>foundation?</em></h2>
            <p>Tell us what you&apos;re planning. We&apos;ll help you find a practical way forward.</p>
            <a className="button button-dark" href="mailto:sales@bitscraft.com?subject=Project%20enquiry%20for%20BITSCRAFT">Start your project <ArrowUpRight size={19} /></a>
          </Reveal>
          <Reveal className="contact-details" delay={120}>
            <div className="contact-detail"><Mail size={19} /><div><span>EMAIL US</span><a href="mailto:sales@bitscraft.com">sales@bitscraft.com</a></div></div>
            <div className="contact-detail"><Phone size={19} /><div><span>CALL US</span><a href="tel:+916362577247">+91 63625 77247</a><a href="tel:+917022265472">+91 70222 65472</a></div></div>
            <div className="contact-detail"><MapPin size={19} /><div><span>VISIT US</span><p>677, 1st Floor, Suite No. 136,<br />27th Main, 13th Cross, HSR Layout,<br />Sector 1, Bengaluru 560102</p></div></div>
          </Reveal>
        </div>
      </section>

      <footer className="footer">
        <div className="container-wide footer-main">
          <div className="footer-brand"><Logo /><p>IT Infrastructure &amp; Security Solutions</p></div>
          <div className="footer-info"><span>CONTACT</span><a href="tel:+916362577247">+91 63625 77247</a><a href="tel:+917022265472">+91 70222 65472</a><a href="mailto:sales@bitscraft.com">sales@bitscraft.com</a></div>
          <div className="footer-info footer-address"><span>VISIT</span><p>677, 1st Floor, Suite No. 136,<br />27th Main, 13th Cross, HSR Layout,<br />Sector 1, Bengaluru 560102</p></div>
        </div>
        <div className="container-wide footer-bottom"><span>© {new Date().getFullYear()} BITSCRAFT. All rights reserved.</span><span>GSTIN 29AFGPL4763E1ZA</span><a href="#top">Back to top <ArrowUpRight size={15} /></a></div>
      </footer>
    </main>
  );
}
