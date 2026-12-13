import { createFileRoute } from "@tanstack/react-router";
import {
  Activity,
  ArrowDownToLine,
  ArrowRight,
  ArrowUpRight,
  BookOpenCheck,
  Check,
  CheckCheck,
  Cloud,
  Code2,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Menu,
  Network,
  Radar,
  Send,
  Server,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Target,
  Workflow,
  X,
} from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

import { createContactMailto } from "@/lib/contact";
import { siteConfig } from "@/site-config";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Belinda Tom | Cloud & Network Engineer" },
      {
        name: "description",
        content:
          "Cloud, network and cybersecurity engineering portfolio for Belinda Tom: projects, skills, certifications and contact details.",
      },
      { property: "og:title", content: "Belinda Tom | Cloud & Network Engineer" },
      {
        property: "og:description",
        content: "Cloud, network and cybersecurity engineering portfolio for Belinda Tom.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const focusAreas = [
  { title: "Cloud security", description: "Hardening Azure workloads, identity and access.", icon: Cloud },
  {
    title: "Network design",
    description: "Segmentation, VLANs, routing, DNS and DHCP.",
    icon: Network,
  },
  {
    title: "Threat detection",
    description: "Traffic analysis, alerts and triage.",
    icon: Radar,
  },
  {
    title: "Incident response",
    description: "Clear, calm steps from detection to recovery.",
    icon: ShieldAlert,
  },
];

const skillGroups = [
  {
    title: "Cloud Technologies",
    subtitle: "Platforms",
    icon: Cloud,
    items: ["Microsoft Azure", "AWS", "Virtualization", "Cloud Security"],
  },
  {
    title: "Networking",
    subtitle: "Infrastructure",
    icon: Network,
    items: [
      "TCP/IP",
      "Routing & Switching",
      "DNS",
      "DHCP",
      "VLANs",
      "VPN Technologies",
      "Network Design",
    ],
  },
  {
    title: "Cybersecurity",
    subtitle: "Defence",
    icon: ShieldCheck,
    items: [
      "Vulnerability Assessment",
      "Security Monitoring",
      "Incident Response",
      "Threat Detection",
      "Identity and Access Management",
      "Risk Management",
    ],
  },
  {
    title: "Tools",
    subtitle: "Daily practice",
    icon: Server,
    items: ["Wireshark", "Nmap", "Nessus", "Linux", "Windows Server", "GitHub"],
  },
];

const expertise = [
  {
    title: "Industrial Engineering",
    description: "Production layout design, line balancing, workflow optimisation and SMV analysis.",
    icon: Workflow,
  },
  {
    title: "Cloud Computing",
    description: "Microsoft Azure and AWS, including EC2, VPC, subnets, load balancers and auto-scaling.",
    icon: Cloud,
  },
  {
    title: "Network Engineering",
    description: "LAN and WAN support, TCP/IP, VoIP, preventive maintenance and technical troubleshooting.",
    icon: Network,
  },
  {
    title: "Cybersecurity",
    description:
      "Fortinet NSE 1 and 2, the Cyber Shujaa certification and ICT Authority cyber awareness.",
    icon: Shield,
  },
  {
    title: "Software Development Foundations",
    description: "Terraform, for infrastructure as code.",
    icon: Code2,
  },
  {
    title: "Data Analytics Foundations",
    description: "Advanced Excel, reporting and workload optimisation.",
    icon: Activity,
  },
  {
    title: "Project Coordination & Client Support",
    description: "Field engineer scheduling, SLA compliance and client reporting.",
    icon: Target,
  },
];

type Project = {
  title: string;
  problem: string;
  done: string;
  tools: string[];
  outcome: string;
  linkKey?: keyof typeof siteConfig.links.projects;
  linkLabel?: string;
  wide?: boolean;
};

const projects: Project[] = [
  {
    title: "Library Management System",
    problem:
      "Library members and staff needed one place to find books and manage borrowing and study-room bookings.",
    done:
      "Built a full-stack application with book search, reading lists, borrow requests and room bookings. Librarians manage the catalogue, requests and bookings, behind JWT sign-in and role-protected routes.",
    tools: ["React", "TypeScript", "NestJS", "Prisma", "PostgreSQL", "Jest"],
    outcome: "A complete library workflow with role-based access and automated tests.",
    linkKey: "library",
    linkLabel: "View the code on GitHub",
    wide: true,
  },
  {
    title: "AfriLens Report Generator",
    problem:
      "Vulnerability scan results are time-consuming to interpret and hard to explain to non-technical stakeholders.",
    done:
      "Built a scan-reporting workflow that parses Nessus, CSV and XLSX findings, groups issues, calculates a severity-weighted risk summary, and prepares remediation guidance with keyword-matched African-context explanations.",
    tools: ["React", "TypeScript", "Vite", "Tailwind CSS", "PapaParse", "SheetJS"],
    outcome:
      "Turns scan findings into a prioritised report structure with remediation guidance and contextual explanations.",
    linkKey: "afriLens",
    linkLabel: "View the code on GitHub",
    wide: true,
  },
  {
    title: "Enterprise Network Infrastructure Design",
    problem:
      "A growing office network needed clear separation between staff, servers, guests and management, plus reliable addressing and secure remote access.",
    done:
      "Designed the VLAN layout, configured inter-VLAN routing, planned DHCP scopes and DNS records, and documented a site-to-site and remote VPN design.",
    tools: ["VLANs", "Routing & switching", "DHCP", "DNS", "VPN"],
    outcome:
      "A documented topology in which each traffic type has its own segment and a defined path.",
  },
  {
    title: "Vulnerability Assessment Using Nessus",
    problem: "The exposure of a lab network was unknown and needed a ranked, actionable view.",
    done: "Ran Nessus scans, checked key findings by hand and confirmed open services with Nmap.",
    tools: ["Nessus", "Nmap"],
    outcome: "A prioritised fix list with clear remediation steps.",
    linkKey: "github",
    linkLabel: "See my GitHub",
  },
  {
    title: "Network Monitoring & Threat Detection",
    problem: "Suspicious traffic is hard to spot in raw logs and packet captures.",
    done:
      "Analysed captures for scanning and unusual DNS patterns, then practised alert triage in a SOC-style workflow.",
    tools: ["Wireshark", "Linux", "LetsDefend"],
    outcome: "Able to take an alert from packets to a clear verdict and next step.",
  },
];

const writeupSteps = [
  {
    title: "Objectives",
    description:
      "Assess a lab network for known vulnerabilities, rank them by risk and produce fixes a non-specialist could follow.",
    icon: Target,
  },
  {
    title: "Methodology",
    description:
      "Defined scope first, then ran credentialed and non-credentialed Nessus scans. I reviewed every high and critical finding by hand and used Nmap to confirm which services were really exposed.",
    icon: Workflow,
  },
  {
    title: "Findings",
    description:
      "Outdated services with known exploits, weak or default settings on web and remote-access services, missing patches, and open ports that no role needed.",
    icon: ShieldAlert,
  },
  {
    title: "Recommendations",
    description:
      "Patch in order of risk, disable unused services, enforce strong TLS and authentication, and schedule recurring scans with each fix tracked to closure.",
    icon: CheckCheck,
  },
  {
    title: "Lessons learned",
    description:
      "Credentialed scans find far more than unauthenticated ones. Many \"critical\" results need context before action, and a clear writeup is what makes fixes stick.",
    icon: BookOpenCheck,
  },
];

const certifications = [
  { name: "Azure Fundamentals", organisation: "Microsoft", date: "Oct 2026" },
  { name: "AWS Certified Cloud Practitioner", organisation: "AWS / eMobilis", date: "Apr 2024" },
  { name: "Terraform (IaC Tool)", organisation: "Resource Cloud Academy", date: "Mar 2024" },
  {
    name: "Fortinet NSE 1 & NSE 2",
    organisation: "Fundamentals in Cyber Security",
    date: "2022",
  },
  { name: "Cloud & Network Security", organisation: "Cyber Shujaa", date: "Aug 2024" },
  {
    name: "Cyber Security & Emerging Technologies Awareness",
    organisation: "ICT Authority",
    date: "May 2024",
  },
  { name: "Computer Networking", organisation: "Alison", date: "Nov 2022" },
];

function NetworkDiagram() {
  return (
    <div className="network-panel glass-panel" aria-label="Secure hub-and-spoke network diagram">
      <div className="network-panel-heading">
        <div>
          <span className="eyebrow">NETWORK TOPOLOGY</span>
          <h2>Secure hub-and-spoke</h2>
        </div>
        <span className="live-indicator"><span /> segmented</span>
      </div>
      <svg
        className="network-diagram"
        viewBox="0 0 560 440"
        role="img"
        aria-labelledby="network-title network-description"
      >
        <title id="network-title">Secure hub-and-spoke network</title>
        <desc id="network-description">
          An Azure virtual network connects through a central firewall to Internet, Identity, Core,
          Monitoring and Workloads.
        </desc>
        <defs>
          <radialGradient id="hub-glow">
            <stop offset="0%" stopColor="var(--teal)" stopOpacity="0.24" />
            <stop offset="100%" stopColor="var(--teal)" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle className="diagram-halo" cx="280" cy="222" r="105" fill="url(#hub-glow)" />
        <path className="network-line" d="M280 75 L280 172" />
        <path className="network-line" d="M232 220 L126 220" />
        <path className="network-line" d="M328 220 L434 220" />
        <path className="network-line" d="M246 258 L172 335" />
        <path className="network-line" d="M314 258 L388 335" />
        <path className="network-line" d="M280 270 L280 348" />
        <circle className="network-packet packet-top">
          <animateMotion dur="3.4s" repeatCount="indefinite" path="M280 75 L280 172" />
        </circle>
        <circle className="network-packet packet-left">
          <animateMotion dur="3.8s" repeatCount="indefinite" path="M232 220 L126 220" />
        </circle>
        <circle className="network-packet packet-right">
          <animateMotion dur="4.2s" repeatCount="indefinite" path="M328 220 L434 220" />
        </circle>
        <g className="diagram-cloud">
          <rect x="207" y="18" width="146" height="58" rx="17" />
          <path d="M250 54a11 11 0 0 1 1-22 16 16 0 0 1 31-2 12 12 0 0 1 2 24h-34Z" />
          <text x="292" y="44">AZURE VNET</text>
          <text className="diagram-sub-label" x="292" y="59">private cloud</text>
        </g>
        <g className="diagram-hub">
          <circle cx="280" cy="220" r="49" />
          <path className="hub-shield" d="M280 185 299 193v16c0 13-8 22-19 29-11-7-19-16-19-29v-16l19-8Z" />
          <path className="hub-check" d="m271 210 6 6 12-13" />
          <text x="280" y="287">FIREWALL</text>
        </g>
        <g className="diagram-node">
          <rect x="17" y="190" width="110" height="59" rx="14" />
          <circle cx="39" cy="219" r="7" />
          <text x="53" y="223">Internet</text>
        </g>
        <g className="diagram-node">
          <rect x="433" y="190" width="110" height="59" rx="14" />
          <circle cx="455" cy="219" r="7" />
          <text x="469" y="223">Identity</text>
        </g>
        <g className="diagram-node diagram-small-node">
          <rect x="117" y="328" width="110" height="52" rx="13" />
          <circle cx="139" cy="354" r="6" />
          <text x="153" y="358">Core</text>
        </g>
        <g className="diagram-node diagram-small-node">
          <rect x="333" y="328" width="110" height="52" rx="13" />
          <circle cx="355" cy="354" r="6" />
          <text x="369" y="358">Monitoring</text>
        </g>
        <g className="diagram-node diagram-small-node">
          <rect x="225" y="348" width="110" height="52" rx="13" />
          <circle cx="247" cy="374" r="6" />
          <text x="261" y="378">Workloads</text>
        </g>
      </svg>
      <div className="network-legend">
        <span><i className="legend-dot legend-teal" /> trusted segment</span>
        <span><i className="legend-dot legend-blue" /> monitored path</span>
      </div>
    </div>
  );
}

function Index() {
  const [activeSection, setActiveSection] = useState("top");
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [contactStatus, setContactStatus] = useState("");

  useEffect(() => {
    const revealNodes = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    revealNodes.forEach((node) => node.classList.add("reveal-on-scroll"));

    const sectionNodes = siteConfig.links.navigation
      .map((item) => document.getElementById(item.sectionId))
      .filter((node): node is HTMLElement => node !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 },
    );

    revealNodes.forEach((node) => observer.observe(node));
    sectionNodes.forEach((node) => observer.observe(node));

    const updateScrollState = () => setIsScrolled(window.scrollY > 24);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateScrollState);
    };
  }, []);

  function handleContactSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const values = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      topic: String(formData.get("topic") ?? ""),
      message: String(formData.get("message") ?? ""),
    };

    setContactStatus(
      "Your email app should open with your message ready to send. Nothing is stored on this page.",
    );
    window.location.href = createContactMailto(values);
  }

  return (
    <div className="portfolio-site">
      <header className={`site-header${isScrolled ? " is-scrolled" : ""}`}>
        <div className="header-inner">
          <a className="brand-mark" href={siteConfig.links.home} aria-label="Belinda Tom home">
            <span className="brand-monogram">BT</span>
            <span className="brand-name">Belinda Tom<span>Cloud &amp; Network</span></span>
          </a>
          <nav className="desktop-nav" aria-label="Primary navigation">
            {siteConfig.links.navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={activeSection === item.sectionId ? "active" : ""}
                aria-current={activeSection === item.sectionId ? "location" : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a className="header-download" href={siteConfig.cvFile} download={siteConfig.cvFilename}>
            <Download size={15} aria-hidden="true" />
            <span>Download CV</span>
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
        <nav
          id="mobile-navigation"
          className={`mobile-nav${menuOpen ? " is-open" : ""}`}
          aria-label="Mobile navigation"
          aria-hidden={!menuOpen}
        >
          {siteConfig.links.navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={activeSection === item.sectionId ? "active" : ""}
              aria-current={activeSection === item.sectionId ? "location" : undefined}
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}<ArrowRight size={15} aria-hidden="true" />
            </a>
          ))}
          <a className="mobile-download" href={siteConfig.cvFile} download={siteConfig.cvFilename}>
            <Download size={15} aria-hidden="true" /> Download CV
          </a>
        </nav>
      </header>

      <main>
        <section className="hero-section" id="top" aria-labelledby="hero-title">
          <div className="hero-grid-texture" aria-hidden="true" />
          <div className="hero-orb hero-orb-one" aria-hidden="true" />
          <div className="hero-orb hero-orb-two" aria-hidden="true" />
          <div className="content-shell hero-layout">
            <div className="hero-copy" data-reveal>
              <p className="eyebrow hero-eyebrow"><span className="eyebrow-line" />Hello, I&apos;m</p>
              <h1 id="hero-title">Belinda <span>Tom</span></h1>
              <p className="hero-role">Cloud &amp; Network Engineer <span>|</span> Junior Cybersecurity</p>
              <p className="hero-statement">
                Building secure, scalable, and resilient cloud and network infrastructures.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href={siteConfig.cvFile} download={siteConfig.cvFilename}>
                  <ArrowDownToLine size={17} aria-hidden="true" /> Download CV
                </a>
                <a className="button button-outline" href={siteConfig.links.projectsSection}>
                  View Projects <ArrowRight size={16} aria-hidden="true" />
                </a>
                <a className="button button-outline" href={siteConfig.links.contactSection}>Contact</a>
              </div>
              <div className="hero-chips" aria-label="Key skills">
                {["Microsoft Azure", "AWS", "Nessus", "Wireshark", "Linux"].map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </div>
            <div className="hero-visual" data-reveal>
              <NetworkDiagram />
              <div className="hero-footnote"><ShieldCheck size={16} aria-hidden="true" /> Security at every layer</div>
            </div>
          </div>
          <a className="scroll-cue" href="#about" aria-label="Scroll to About me">
            <span /> Scroll to explore
          </a>
        </section>

        <section className="content-section about-section" id="about" aria-labelledby="about-title">
          <div className="content-shell">
            <div className="section-heading" data-reveal>
              <p className="eyebrow">01 / About me</p>
              <h2 id="about-title">Engineering networks <span>that people can trust.</span></h2>
            </div>
            <div className="about-layout">
              <p className="about-copy" data-reveal>
                I&apos;m Belinda Tom, a cloud and network engineer with a focus on cybersecurity. I build
                and test environments in AWS, Azure, and on-premises networks, then look for the weak
                points before anyone else does. My goal is a security-focused engineering role where I
                can design resilient infrastructure, monitor it well, and help teams respond quickly
                when something goes wrong.
              </p>
              <div className="focus-grid">
                {focusAreas.map(({ title, description, icon: Icon }) => (
                  <article className="focus-card glass-panel" key={title} data-reveal>
                    <span className="icon-tile"><Icon size={20} aria-hidden="true" /></span>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="content-section skills-section" id="skills" aria-labelledby="skills-title">
          <div className="content-shell">
            <div className="section-heading" data-reveal>
              <p className="eyebrow">02 / Skills</p>
              <h2 id="skills-title">Cloud, networking and security, <span>in one toolkit.</span></h2>
            </div>
            <div className="skills-grid">
              {skillGroups.map(({ title, subtitle, icon: Icon, items }, index) => (
                <article className="skill-card glass-panel" key={title} data-reveal>
                  <div className="card-topline"><span>0{index + 1}</span><Icon size={21} aria-hidden="true" /></div>
                  <h3>{title}</h3>
                  <p className="card-subtitle">{subtitle}</p>
                  <ul className="skill-list">
                    {items.map((item) => <li key={item}><Check size={14} aria-hidden="true" />{item}</li>)}
                  </ul>
                </article>
              ))}
            </div>
            <div className="expertise-heading" data-reveal>
              <p className="eyebrow">Beyond the security stack</p>
              <h3>Engineering, delivery and client support, <span>beyond the security stack.</span></h3>
              <p>
                Years of practical work across industrial engineering, field networks and cloud, so I
                can explain a problem to the people who have to fix it.
              </p>
            </div>
            <div className="expertise-grid">
              {expertise.map(({ title, description, icon: Icon }) => (
                <article className="expertise-card" key={title} data-reveal>
                  <Icon size={19} aria-hidden="true" />
                  <h4>{title}</h4>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section projects-section" id="projects" aria-labelledby="projects-title">
          <div className="content-shell">
            <div className="section-heading section-heading-row" data-reveal>
              <div>
                <p className="eyebrow">03 / Projects &amp; labs</p>
                <h2 id="projects-title">Hands-on work, <span>documented end to end.</span></h2>
              </div>
              <p className="section-intro">
                Each project follows the same story: the problem, what I did, the tools I used and the outcome.
              </p>
            </div>
            <div className="projects-grid">
              {projects.map((project, index) => (
                <article
                  className={`project-card glass-panel${project.wide ? " project-wide" : ""}`}
                  key={project.title}
                  data-reveal
                >
                  <div className="project-preview">
                    <div className="preview-window-bar"><i /><i /><i /><span>PROJECT / {String(index + 1).padStart(2, "0")}</span></div>
                    <div className="preview-graphic" aria-hidden="true">
                      <span className="preview-ring ring-one" />
                      <span className="preview-ring ring-two" />
                      <span className="preview-node"><ShieldCheck size={24} /></span>
                      <span className="preview-line line-one" /><span className="preview-line line-two" />
                      <span className="preview-line line-three" />
                    </div>
                    <span className="preview-caption">Project screenshot placeholder</span>
                  </div>
                  <div className="project-content">
                    <div className="project-title-row">
                      <span className="project-index">0{index + 1}</span>
                      <h3>{project.title}</h3>
                    </div>
                    <dl className="project-details">
                      <div><dt>Problem</dt><dd>{project.problem}</dd></div>
                      <div><dt>What was done</dt><dd>{project.done}</dd></div>
                      <div>
                        <dt>Tools used</dt>
                        <dd className="tool-chips">{project.tools.map((tool) => <span key={tool}>{tool}</span>)}</dd>
                      </div>
                      <div><dt>Outcome</dt><dd>{project.outcome}</dd></div>
                    </dl>
                    {project.linkKey && project.linkLabel ? (
                      <a className="text-link project-link" href={siteConfig.links.projects[project.linkKey]} target="_blank" rel="noreferrer">
                        {project.linkLabel}<ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section writeups-section" id="writeups" aria-labelledby="writeups-title">
          <div className="content-shell">
            <div className="section-heading" data-reveal>
              <p className="eyebrow">04 / Technical writeups</p>
              <h2 id="writeups-title">Notes from the lab, <span>written up for other engineers.</span></h2>
            </div>
            <article className="featured-writeup glass-panel" data-reveal>
              <div className="writeup-intro">
                <span className="featured-badge"><span /> Featured writeup</span>
                <div className="writeup-icon"><ShieldAlert size={27} aria-hidden="true" /></div>
                <h3>Conducting a Vulnerability Assessment with Nessus</h3>
                <p>
                  How I scoped, scanned and triaged a lab network, and turned raw findings into fixes
                  someone can actually schedule.
                </p>
                <div className="writeup-tags">
                  {["Nessus", "Nmap", "Vulnerability management"].map((tag) => <span key={tag}>{tag}</span>)}
                </div>
                <a className="button button-outline writeup-button" href={siteConfig.links.contactSection}>
                  Ask me about it <ArrowRight size={15} aria-hidden="true" />
                </a>
              </div>
              <ol className="writeup-steps">
                {writeupSteps.map(({ title, description, icon: Icon }, index) => (
                  <li key={title}>
                    <span className="step-number">0{index + 1}</span>
                    <span className="step-icon"><Icon size={18} aria-hidden="true" /></span>
                    <div><h4>{title}</h4><p>{description}</p></div>
                  </li>
                ))}
              </ol>
            </article>
            <div className="reserved-writeups">
              <article className="reserved-card" data-reveal>
                <span className="reserved-icon"><BookOpenCheck size={20} aria-hidden="true" /></span>
                <div><span className="eyebrow">Coming next</span><h3>Next writeup</h3></div>
                <span className="reserved-label">Reserved</span>
              </article>
              <article className="reserved-card" data-reveal>
                <span className="reserved-icon"><ArrowDownToLine size={20} aria-hidden="true" /></span>
                <div><span className="eyebrow">Newest first</span><h3>Archive</h3></div>
                <span className="reserved-label">Reserved</span>
              </article>
            </div>
          </div>
        </section>

        <section className="content-section certifications-section" id="certifications" aria-labelledby="certifications-title">
          <div className="content-shell">
            <div className="section-heading" data-reveal>
              <p className="eyebrow">05 / Learning path</p>
              <h2 id="certifications-title">Certifications <span>&amp; education.</span></h2>
              <p className="section-intro">
                The credentials and training behind the work, in the order I earned or started them.
              </p>
            </div>
            <div className="timeline-columns">
              <div className="timeline-column" data-reveal>
                <div className="timeline-heading"><span className="timeline-heading-icon"><ShieldCheck size={19} /></span><h3>Certifications</h3></div>
                <ol className="timeline-list">
                  {certifications.map((item) => (
                    <li className="timeline-item" key={item.name}>
                      <span className="timeline-dot" />
                      <div className="timeline-card glass-panel">
                        <div className="timeline-card-top"><span className="completed-tag"><Check size={12} />Completed</span><time>{item.date}</time></div>
                        <h4>{item.name}</h4>
                        <p>{item.organisation}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="timeline-column education-column" data-reveal>
                <div className="timeline-heading"><span className="timeline-heading-icon"><GraduationCap size={19} /></span><h3>Education</h3></div>
                <ol className="timeline-list">
                  <li className="timeline-item">
                    <span className="timeline-dot" />
                    <div className="timeline-card glass-panel">
                      <div className="timeline-card-top"><span className="education-tag">Degree</span><time>2018–2022</time></div>
                      <h4>BSc. Electronics (2nd Upper)</h4>
                      <p>South Eastern Kenya University</p>
                    </div>
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </section>

        <section className="content-section cv-section" id="cv" aria-labelledby="cv-title">
          <div className="content-shell cv-layout">
            <div className="cv-copy" data-reveal>
              <p className="eyebrow">06 / CV</p>
              <h2 id="cv-title">Take my CV <span>with you.</span></h2>
              <p>
                A one-page summary of my experience, skills, projects and certifications, ready to
                share with your hiring team.
              </p>
              <div className="cv-actions">
                <a className="button button-primary" href={siteConfig.cvFile} download={siteConfig.cvFilename}>
                  <Download size={16} aria-hidden="true" /> Download CV (PDF)
                </a>
                <a className="button button-outline" href={siteConfig.links.contactSection}>Get in touch</a>
              </div>
              <aside className="recruiter-callout">
                <span className="callout-mark"><Target size={19} aria-hidden="true" /></span>
                <div>
                  <span className="eyebrow">For recruiters</span>
                  <p>
                    I&apos;m open to cloud, network and security engineering roles. Tell me about the role
                    and the team. I&apos;ll reply with my availability and a walkthrough of the projects
                    that fit best.
                  </p>
                </div>
              </aside>
            </div>
            <div className="resume-wrap" data-reveal>
              <div className="resume-paper" aria-label="CV preview">
                <div className="resume-topline"><span>BT / CV</span><span>2026</span></div>
                <h3>Belinda Tom</h3>
                <p className="resume-role">Cloud &amp; Network Engineer | Junior Cybersecurity</p>
                <div className="resume-rule" />
                <div className="resume-block"><h4>Profile</h4><p>Cloud and network engineer focused on cybersecurity, resilient infrastructure and security monitoring.</p></div>
                <div className="resume-block"><h4>Cloud</h4><p>Microsoft Azure · AWS · Virtualization · Cloud Security</p></div>
                <div className="resume-block"><h4>Networking</h4><p>TCP/IP · Routing &amp; Switching · DNS · DHCP · VLANs · VPN</p></div>
                <div className="resume-block"><h4>Security</h4><p>Vulnerability Assessment · Threat Detection · Incident Response · Nessus · Wireshark</p></div>
                <div className="resume-block"><h4>Projects</h4><p>Library Management System · AfriLens Report Generator · Enterprise Network Design</p></div>
                <div className="resume-block"><h4>Certifications</h4><p>Azure Fundamentals · AWS Cloud Practitioner · Fortinet NSE 1 &amp; 2 · Cyber Shujaa</p></div>
                <div className="resume-block"><h4>Education</h4><p>BSc. Electronics (2nd Upper) · South Eastern Kenya University</p></div>
                <div className="resume-footer"><span>Cloud &amp; Network</span><span>Cybersecurity</span></div>
              </div>
              <span className="resume-shadow" aria-hidden="true" />
            </div>
          </div>
        </section>

        <section className="content-section contact-section" id="contact" aria-labelledby="contact-title">
          <div className="content-shell">
            <div className="section-heading" data-reveal>
              <p className="eyebrow">07 / Contact</p>
              <h2 id="contact-title">Let&apos;s Connect.</h2>
              <p className="section-intro">
                Whether it&apos;s a role, a project or a conversation about cloud security, send a note
                and I&apos;ll get back to you.
              </p>
            </div>
            <div className="contact-layout">
              <div className="contact-links" data-reveal>
                <a className="contact-link-card glass-panel" href={`mailto:${siteConfig.email}`} target="_blank" rel="noreferrer">
                  <span className="contact-link-icon"><Mail size={20} aria-hidden="true" /></span>
                  <span><small>Email</small><strong>{siteConfig.email}</strong></span>
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
                <a className="contact-link-card glass-panel" href={siteConfig.links.socials.linkedin} target="_blank" rel="noreferrer">
                  <span className="contact-link-icon"><Linkedin size={20} aria-hidden="true" /></span>
                  <span><small>LinkedIn</small><strong>Connect professionally</strong></span>
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
                <a className="contact-link-card glass-panel" href={siteConfig.links.socials.github} target="_blank" rel="noreferrer">
                  <span className="contact-link-icon"><Github size={20} aria-hidden="true" /></span>
                  <span><small>GitHub</small><strong>Explore my repositories</strong></span>
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
                <div className="contact-aside"><span className="status-dot" /> Open to cloud, network and security engineering roles</div>
              </div>
              <form className="contact-form glass-panel" onSubmit={handleContactSubmit} data-reveal>
                <div className="form-heading"><span className="icon-tile"><Send size={18} aria-hidden="true" /></span><div><h3>Send a note</h3><p>All fields are required.</p></div></div>
                <div className="form-grid">
                  <label className="form-field" htmlFor="contact-name">Your name <span>*</span>
                    <input id="contact-name" name="name" type="text" placeholder="Your name" autoComplete="name" required />
                  </label>
                  <label className="form-field" htmlFor="contact-email">Email address <span>*</span>
                    <input id="contact-email" name="email" type="email" placeholder="you@example.com" autoComplete="email" required />
                  </label>
                  <label className="form-field form-field-wide" htmlFor="contact-topic">What&apos;s this about? <span>*</span>
                    <input id="contact-topic" name="topic" type="text" placeholder="e.g. A cloud security role, a project collaboration, or a quick chat" required />
                  </label>
                  <label className="form-field form-field-wide" htmlFor="contact-message">Message <span>*</span>
                    <textarea id="contact-message" name="message" rows={5} placeholder="Write your message here..." required />
                  </label>
                </div>
                <button className="button button-primary submit-button" type="submit">Send message <ArrowRight size={16} aria-hidden="true" /></button>
                <p className="form-note">Sending opens your email app with your message ready to go, so nothing is stored on this page.</p>
                <p className="form-status" role="status" aria-live="polite">{contactStatus}</p>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="content-shell">
          <div className="footer-main">
            <div className="footer-brand">
              <a className="footer-name" href={siteConfig.links.home}>{siteConfig.name}<span>.</span></a>
              <p>Securing Networks. Protecting Data. Building the Cloud.</p>
            </div>
            <nav className="footer-nav" aria-label="Footer navigation">
              <span className="eyebrow">Explore</span>
              {siteConfig.links.navigation.map((item) => <a key={item.label} href={item.href}>{item.label}</a>)}
            </nav>
            <div className="footer-socials">
              <span className="eyebrow">Find me online</span>
              <div>
                <a href={`mailto:${siteConfig.email}`} target="_blank" rel="noreferrer" aria-label="Email Belinda Tom"><Mail size={18} /></a>
                <a href={siteConfig.links.socials.linkedin} target="_blank" rel="noreferrer" aria-label="Belinda Tom on LinkedIn"><Linkedin size={18} /></a>
                <a href={siteConfig.links.socials.github} target="_blank" rel="noreferrer" aria-label="Belinda Tom on GitHub"><Github size={18} /></a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 Belinda Tom. All rights reserved.</span>
            <span>Cloud &amp; Network Engineer · Cybersecurity</span>
          </div>
        </div>
      </footer>
    </div>
  );
}