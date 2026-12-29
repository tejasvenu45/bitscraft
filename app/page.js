"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  AudioLines,
  BatteryCharging,
  Cable,
  Camera,
  Search,
  Pause,
  Play,
  ArrowLeft,
  Database,
  LockKeyhole,
  Mail,
  MapPin,
  Menu,
  Network,
  Phone,
  RadioTower,
  Router,
  Server,
  ShieldCheck,
  Video,
  Wifi,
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
  {
    number: "07",
    icon: Server,
    title: "Data servers",
    detail: "Powering your critical business operations.",
    description: "Enterprise-grade server solutions designed for reliable computing, business continuity, scalability and demanding workloads.",
    image: "/images/infrastructure-hero.png",
    alt: "Enterprise data center with rack-mounted server infrastructure",
    tags: ["Enterprise servers", "High availability", "Scalability"],
  },
];

const serviceCount = String(services.length + featuredServices.length).padStart(2, "0");

const manufacturers = {
  delton: ["Delton", "deltoncables.com"],
  polycab: ["Polycab", "polycab.com"],
  finolex: ["Finolex", "finolex.com"],
  molex: ["Molex", "molex.com"],
  commscope: ["CommScope", "commscope.com"],
  dlink: ["D-Link", "dlink.com", "dlink"],
  honeywell: ["Honeywell", "honeywell.com", "honeywell"],
  bosch: ["Bosch", "bosch.com", "bosch"],
  hikvision: ["Hikvision", "hikvision.com"],
  cisco: ["Cisco", "cisco.com", "cisco"],
  ruckus: ["Ruckus", "ruckusnetworks.com"],
  aruba: ["HPE Aruba", "arubanetworks.com"],
  dell: ["Dell Technologies", "dell.com", "dell"],
  hpe: ["HPE", "hpe.com", "hewlettpackardenterprise"],
  lenovo: ["Lenovo", "lenovo.com", "lenovo"],
  juniper: ["Juniper Networks", "juniper.net", "junipernetworks"],
  mikrotik: ["MikroTik", "mikrotik.com", "mikrotik"],
  fortinet: ["Fortinet", "fortinet.com", "fortinet"],
  sophos: ["Sophos", "sophos.com", "sophos"],
  paloalto: ["Palo Alto Networks", "paloaltonetworks.com", "paloaltonetworks"],
  netrack: ["NetRack", "netrackindia.com"],
  rittal: ["Rittal", "rittal.com"],
  schneider: ["Schneider Electric", "se.com", "schneiderelectric"],
  apc: ["APC", "apc.com"],
  eaton: ["Eaton", "eaton.com"],
  vertiv: ["Vertiv", "vertiv.com"],
  logitech: ["Logitech", "logitech.com", "logitech"],
  poly: ["Poly", "poly.com", "poly"],
  yealink: ["Yealink", "yealink.com"],
  netapp: ["NetApp", "netapp.com", "netapp"],
};

const oemCategories = [
  { title: "Cables – Telephone & Communication", group: "Cabling", icon: Cable, brands: ["delton", "polycab", "finolex"] },
  { title: "Structured Cabling & Fibre Optic Networking", group: "Cabling", icon: Network, brands: ["molex", "commscope", "dlink"] },
  { title: "CCTV Cameras & Surveillance", group: "Security", icon: Camera, brands: ["honeywell", "bosch", "hikvision"] },
  { title: "Network Switches", group: "Networking", icon: Network, brands: ["cisco", "ruckus", "aruba"] },
  { title: "Servers", group: "Data centre", icon: Server, brands: ["dell", "hpe", "lenovo"] },
  { title: "Routers", group: "Networking", icon: Router, brands: ["cisco", "juniper", "mikrotik"] },
  { title: "Firewalls & Network Security", group: "Security", icon: ShieldCheck, brands: ["fortinet", "sophos", "paloalto"] },
  { title: "Network Racks", group: "Data centre", icon: Server, brands: ["netrack", "rittal", "schneider"] },
  { title: "UPS & Power Backup", group: "Data centre", icon: BatteryCharging, brands: ["apc", "eaton", "vertiv"] },
  { title: "Wireless Networking & Access Points", group: "Networking", icon: Wifi, brands: ["ruckus", "cisco", "aruba"] },
  { title: "Video Conferencing & Collaboration", group: "Collaboration", icon: Video, brands: ["logitech", "poly", "yealink"] },
  { title: "Enterprise Storage Solutions", group: "Data centre", icon: Database, brands: ["dell", "hpe", "netapp"] },
];

function ManufacturerMark({ brand }) {
  const [name, domain, slug] = manufacturers[brand];
  const [attempt, setAttempt] = useState(0);
  const sources = [
    ...(slug ? [`https://cdn.simpleicons.org/${slug}`] : []),
    `https://www.google.com/s2/favicons?domain=${domain}&sz=128`,
  ];
  return (
    <li className="oem-brand" data-fallback={attempt >= sources.length}>
      <div className="oem-mark">
        {attempt < sources.length && <img src={sources[attempt]} alt="" loading="lazy" width="72" height="44" onError={() => setAttempt((current) => current + 1)} />}
        {attempt >= sources.length && <span className="oem-mark-fallback" aria-hidden="true">{name}</span>}
      </div>
      <span className="oem-brand-name">{name}</span>
    </li>
  );
}

const clients = [
  { name: "ISTRAC", logo: "/images/clients/isro.svg", logoAlt: "ISRO logo", group: "ISRO" },
  { name: "URSC", logo: "/images/clients/isro.svg", logoAlt: "ISRO logo", group: "ISRO" },
  { name: "HSFC", logo: "/images/clients/hsfc.png", logoAlt: "HSFC ISRO logo", group: "ISRO" },
  { name: "BEL", logo: "/images/clients/bel.jpg", logoAlt: "Bharat Electronics logo" },
  { name: "Wipro", logo: "/images/clients/wipro.png", mark: "wipro" },
  { name: "Syngene", logo: "/images/clients/syngene.png", mark: "syngene" },
  { name: "OMEGA Healthcare", logo: "/images/clients/omega.png", mark: "omega" },
  { name: "KPA", logo: "/images/clients/kpa.jpg", mark: "kpa", subtitle: "Karnataka Police Academy" },
  { name: "L&T", logo: "/images/clients/lt.svg", logoAlt: "Larsen & Toubro logo" },
  { name: "KPCL", logo: "/images/clients/kpcl.png", mark: "kpcl", subtitle: "Karnataka Power Corporation Limited" },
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
    if (!node || typeof IntersectionObserver === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    node.classList.add("reveal-ready");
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
        <a className="quick-call" href="tel:+916362577247" aria-label="Call Bitscraft sales"><Phone size={19} /></a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#services">Solutions</a>
          <a href="#approach">Our approach</a>
          <a href="#clients">Clients</a>
          <a href="#oems">OEMs</a>
        </nav>
        <a className="header-cta" href="#contact">Get a quote <ArrowUpRight size={16} strokeWidth={2} /></a>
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
      <nav id="mobile-menu" inert={!menuOpen} className={`mobile-nav ${menuOpen ? "mobile-nav-open" : ""}`} aria-label="Mobile navigation">
        <a href="#about" onClick={close}>About <ArrowUpRight size={18} /></a>
        <a href="#services" onClick={close}>Solutions <ArrowUpRight size={18} /></a>
        <a href="#approach" onClick={close}>Our approach <ArrowUpRight size={18} /></a>
        <a href="#clients" onClick={close}>Clients <ArrowUpRight size={18} /></a>
        <a href="#oems" onClick={close}>OEMs <ArrowUpRight size={18} /></a>
        <a href="#contact" onClick={close}>Contact <ArrowUpRight size={18} /></a>
      </nav>
    </header>
  );
}

function Eyebrow({ children, light = false }) {
  return <p className={`eyebrow ${light ? "eyebrow-light" : ""}`}><span className="eyebrow-line" />{children}</p>;
}

const highlights = [featuredServices[1], featuredServices[2], featuredServices[0]];

function Hero() {
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(motion.matches);
    sync();
    motion.addEventListener("change", sync);
    return () => motion.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (paused || reducedMotion) return;
    const timer = window.setTimeout(() => setSlide((slide + 1) % highlights.length), 1500);
    return () => window.clearTimeout(timer);
  }, [slide, paused, reducedMotion]);

  const current = highlights[slide];
  return (
    <section className="hero" aria-labelledby="hero-title">
      {highlights.map((item, index) => (
        <img className="hero-image" key={item.title} src={item.image} alt=""
          data-active={index === slide} fetchPriority={index === 0 ? "high" : "auto"} />
      ))}
      <div className="hero-overlay" />
      <div className="container-wide hero-content">
        <div className="hero-copy">
          <div className="hero-kicker"><span className="pulse-dot" /> NETWORK INFRASTRUCTURE · BENGALURU</div>
          <h1 id="hero-title">Enterprise networks.<br /><em>Built on site.</em></h1>
          <p>We design, install and support the cabling, switches, servers and security systems that keep your sites connected.</p>
          <div className="hero-actions">
            <a href="#contact" className="button button-primary">Get a quote <ArrowUpRight size={18} /></a>
            <a href="#services" className="button button-ghost">Explore services <ArrowDownRight size={18} /></a>
          </div>
        </div>
        <div className="highlights" role="group" aria-label="Featured services">
          <a aria-live={paused || reducedMotion ? "polite" : "off"} href={"#service-" + current.number}>{current.title} <ArrowUpRight size={17} /></a>
          {!reducedMotion && (
            <button type="button" aria-label={paused ? "Resume slideshow" : "Pause slideshow"} onClick={() => setPaused(!paused)}>
              {paused ? <Play size={16} /> : <Pause size={16} />}
            </button>
          )}
          <button type="button" aria-label="Previous service" onClick={() => setSlide((slide + highlights.length - 1) % highlights.length)}><ArrowLeft size={19} /></button>
          <button type="button" aria-label="Next service" onClick={() => setSlide((slide + 1) % highlights.length)}><ArrowRight size={19} /></button>
        </div>
      </div>
    </section>
  );
}

function EnquiryLink({ title }) {
  const subject = encodeURIComponent("Quote request – " + title);
  const body = encodeURIComponent("Hello Bitscraft,\n\nPlease quote for " + title + ".\n\nSite location: \nRequirements and quantities: \nTarget date: \nContact number: ");
  return <a className="enquiry" aria-label={"Email for a quote on " + title} href={"mailto:sales@bitscraft.com?subject=" + subject + "&body=" + body}>Request a quote <ArrowUpRight size={16} /></a>;
}

function OemCard({ category: { title, icon: Icon, brands } }) {
  return (
    <article className="oem-card">
      <div className="oem-card-heading">
        <Icon size={26} strokeWidth={1.5} />
        <h3>{title}</h3>
      </div>
      <ul className="oem-brands">
        {brands.map((brand) => <ManufacturerMark key={brand} brand={brand} />)}
      </ul>
    </article>
  );
}

const midpoint = Math.ceil(oemCategories.length / 2);
const oemRows = [oemCategories.slice(0, midpoint), oemCategories.slice(midpoint)];

function OemStrip() {
  const [paused, setPaused] = useState(false);
  return (
    <div className="oem-strip" data-paused={paused}>
      <div className="oem-window">
        {oemRows.map((row, index) => (
          <div className="oem-belt" key={index}>
            {[0, 1].map((copy) => (
              <div className="oem-set" key={copy} aria-hidden={copy === 1}>
                {row.map((category) => <OemCard key={category.title} category={category} />)}
              </div>
            ))}
          </div>
        ))}
      </div>
      <button type="button" className="motion-toggle" onClick={() => setPaused(!paused)}>
        {paused ? <Play size={15} /> : <Pause size={15} />}
        {paused ? "Resume" : "Pause"} OEMs
      </button>
    </div>
  );
}

function ClientStrip() {
  const [paused, setPaused] = useState(false);
  return (
    <div className="client-strip" data-paused={paused}>
      <div className="client-window">
        <div className="client-belt">
          {[0, 1].map((copy) => (
            <ul className="client-list" key={copy} aria-hidden={copy === 1}>
              {clients.map((client) => (
                <li key={client.name}>
                  {client.logo && (
                    <div className="client-mark" data-mark={client.mark}>
                      <img src={client.logo} alt={client.group || ""} loading="lazy" />
                    </div>
                  )}
                  <span>{client.name}{client.subtitle && <small>{client.subtitle}</small>}</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <button type="button" className="motion-toggle" onClick={() => setPaused(!paused)}>
        {paused ? <Play size={15} /> : <Pause size={15} />}
        {paused ? "Resume" : "Pause"}
      </button>
    </div>
  );
}

const branches = [
  [Cable, 40, 32, "M180 100H142L74 32H40"],
  [Wifi, 24, 100, "M180 100H24"],
  [ShieldCheck, 40, 168, "M180 100H142L74 168H40"],
  [Server, 320, 32, "M180 100H218L286 32H320"],
  [Camera, 336, 100, "M180 100H336"],
  [Database, 320, 168, "M180 100H218L286 168H320"],
];

function NetworkDiagram() {
  return (
    <svg className="network-diagram" viewBox="0 0 360 200" aria-hidden="true" fill="none">
      {branches.map(([Icon, x, y, path], index) => (
        <g key={path}>
          <path d={path} stroke="#526366" />
          <path className="signal" pathLength="100" d={path} stroke="currentColor" strokeWidth="2" strokeLinecap="round" style={{ animationDelay: index * 0.42 + "s" }} />
          <circle cx={x} cy={y} r="22" fill="#142730" stroke="#485b61" />
          <Icon x={x - 10} y={y - 10} size={20} strokeWidth={1.5} />
        </g>
      ))}
      <circle cx="180" cy="100" r="42" stroke="currentColor" opacity=".3" />
      <circle cx="180" cy="100" r="34" fill="#08161b" stroke="currentColor" />
      <image href="/images/bitscraft-symbol.svg" x="155" y="84" width="50" height="32" />
    </svg>
  );
}

const filters = ["All", ...new Set(oemCategories.map(({ group }) => group))];

export default function Home() {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const query = search.trim().toLowerCase();
  const matches = oemCategories.filter(({ title, group, brands }) =>
    (filter === "All" || filter === group) &&
    [title, group, ...brands.map((key) => manufacturers[key][0])].some((label) => label.toLowerCase().includes(query))
  );
  return (
    <main id="top">
      <Header />

      <Hero />

      <section id="about" className="about-section section-pad">
        <div className="container-wide about-grid">
          <Reveal className="about-left">
            <Eyebrow>WHO WE ARE</Eyebrow>
            <h2>One team from<br /><span>design to support.</span></h2>
          </Reveal>
          <Reveal className="about-right" delay={100}>
            <p className="lead">Opening a new office or upgrading a live network?</p>
            <p>We map your site, plan cable routes and select equipment around the devices you use. The same team installs and configures the network, connects cameras and phones, and provides on-site support after handover.</p>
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
            <p>Choose a service to request a quote, or send us your full project brief for a combined proposal.</p>
          </Reveal>
          <div className="services-grid">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Reveal key={service.number} delay={index * 70}>
                  <article className="service-card">
                    <div className="service-top"><span>{service.number} / {serviceCount}</span></div>
                    <div className="service-icon"><Icon size={31} strokeWidth={1.5} /></div>
                    <h3>{service.title}</h3>
                    <p className="service-detail">{service.detail}</p>
                    <p className="service-description">{service.description}</p>
                    <div className="service-tags">{service.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                    <EnquiryLink title={service.title} />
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
                  <article className="feature-card" id={"service-" + service.number}>
                    <div className="feature-image-wrap"><img src={service.image} alt={service.alt} loading="lazy" /></div>
                    <div className="feature-content">
                      <div className="service-top"><span>{service.number} / {serviceCount}</span><Icon size={23} strokeWidth={1.5} /></div>
                      <h3>{service.title}</h3>
                      <p className="feature-detail">{service.detail}</p>
                      <p className="feature-description">{service.description}</p>
                      <div className="service-tags">{service.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                      <EnquiryLink title={service.title} />
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
          <a className="oem-jump" href="#oems">Solutions sourced from OEMs <ArrowDownRight size={19} /></a>
        </div>
      </section>

      <div className="statement-section">
        <div className="container-wide brief">
          <p>Have a bill of quantities?</p>
          <a href="mailto:sales@bitscraft.com?subject=Quotation%20for%20attached%20BOQ">Email your BOQ for a quote <ArrowUpRight size={20} /></a>
        </div>
      </div>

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
                <div className="step-row"><span className="step-number">{step.number}</span><div><h3>{step.title}</h3><p>{step.text}</p></div></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="clients" className="clients-section section-pad">
        <div className="container-wide">
          <Reveal className="clients-top"><div><Eyebrow light>PEOPLE WE WORK WITH</Eyebrow><h2>Our <em>clients.</em></h2></div><p>We support organisations in aerospace, healthcare, education, energy and engineering.</p></Reveal>
          <ClientStrip />

        </div>
      </section>

      <section id="oems" className="oem-section section-pad" aria-labelledby="oem-title">
        <div className="container-wide">
          <Reveal className="section-heading oem-heading">
            <div><Eyebrow light>OUR TECHNOLOGY ECOSYSTEM</Eyebrow><h2 id="oem-title">Solutions sourced<br /> from <em>leading OEMs.</em></h2>
              <p>Explore {Object.keys(manufacturers).length} manufacturers across {oemCategories.length} equipment categories.</p>
            </div>
            <NetworkDiagram />
          </Reveal>
          <div className="oem-tools">
            <div className="oem-filters" role="group" aria-label="Filter equipment">
              {filters.map((name) => (
                <button key={name} type="button" aria-pressed={filter === name} onClick={() => setFilter(name)}>{name}</button>
              ))}
            </div>
            <div className="brand-search">
            <label><Search size={20} /><input type="search" value={search} aria-label="Search brands and equipment" placeholder="Search Cisco, servers, CCTV…" onChange={(event) => setSearch(event.target.value)} /></label>
            <span className="sr-only" role="status">{matches.length} {matches.length === 1 ? "category" : "categories"}</span>
          </div>
          </div>
          {!matches.length && <p>No matches. <button className="reset-search" onClick={() => { setSearch(""); setFilter("All"); }}>Show all brands</button> or <a href="#contact">ask our team</a>.</p>}
          {filter === "All" && !query ? (
            <OemStrip />
          ) : (
            <div className="oem-grid">
              {matches.map((category) => <OemCard key={category.title} category={category} />)}
            </div>
          )}
          <p className="oem-note">OEM selection is based on project requirements, technical suitability and availability. Manufacturer marks identify sourcing options and do not imply formal partnership or authorization.</p>
        </div>
      </section>

      <section id="contact" className="contact-section">
        <div className="container-wide contact-layout">
          <Reveal className="contact-main">
            <Eyebrow>LET&apos;S BUILD BETTER</Eyebrow>
            <h2>Tell us about<br /><em>your project.</em></h2>
            <p>Share your site location, equipment list and timeline. We’ll help you plan the work and prepare a quote.</p>
            <a className="button button-dark" href="mailto:sales@bitscraft.com?subject=Project%20enquiry%20for%20BITSCRAFT">Email sales <ArrowUpRight size={19} /></a>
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
