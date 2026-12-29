import {
  ArrowUpRight,
  BarChart3,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  Facebook,
  Globe2,
  Instagram,
  Linkedin,
  Menu,
  MessageSquareText,
  X,
} from "lucide-react";
import { useState } from "react";
import bannerImage from "../assets/banner main.webp";
import pathikLogo from "../assets/pathik.png";

const navItems = [
  ["About Us", "/about-us"],
  ["Services", "/services"],
  ["Campaigns", "/campaigns"],
  ["Case Studies", "/case-studies"],
  ["Our Work", "/our-work"],
  ["Insights", "/insights"],
] as const;

const serviceList = [
  [
    BarChart3,
    "DM Strategy & Planning",
    "Plan digital communication with clear goals and direction.",
  ],
  [Globe2, "Social Media Management", "Keep your public conversation active and relevant."],
  [BriefcaseBusiness, "Website Development", "Create a strong and credible digital home."],
  [
    MessageSquareText,
    "Online Advertisement",
    "Reach the right audiences with focused digital campaigns.",
  ],
] as const;

export function PathikHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="site-header">
      <a className="logo-link" href="/">
        <img
          className="pathik-logo"
          src={pathikLogo}
          alt="PATHIK - Your Political Communication Excellence"
        />
      </a>
      <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Primary navigation">
        <a href="/">Home</a>
        {navItems.map(([label, path]) =>
          label === "Services" ? (
            <div className="nav-dropdown" key={path}>
              <a href={path} className="nav-dropdown-trigger">
                Services <ChevronDown size={13} />
              </a>
              <div className="nav-dropdown-menu">
                {serviceList.map(([, title]) => (
                  <a href="/services" key={title}>
                    {title}
                  </a>
                ))}
              </div>
            </div>
          ) : (
            <a href={path} key={path}>
              {label}
              {["Campaigns", "Insights"].includes(label) && <ChevronDown size={13} />}
            </a>
          ),
        )}
        <a href="/contact" className="nav-contact">
          Contact <ArrowUpRight size={14} />
        </a>
      </nav>
      <div className="header-social-links" aria-label="Social links">
        <a href="/contact" className="header-social-link instagram-link" aria-label="Instagram">
          <Instagram size={21} strokeWidth={1.8} />
        </a>
        <a href="/contact" className="header-social-link linkedin-link" aria-label="LinkedIn">
          <Linkedin size={21} strokeWidth={1.8} />
        </a>
        <a href="/contact" className="header-social-link facebook-link" aria-label="Facebook">
          <Facebook size={21} strokeWidth={1.8} />
        </a>
      </div>
      <button
        className="menu-toggle"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
    </header>
  );
}

export function PathikFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <a className="logo-link footer-logo-link" href="/">
          <img
            className="pathik-logo"
            src={pathikLogo}
            alt="PATHIK - Your Political Communication Excellence"
          />
        </a>
        <p>
          Strategic Guidance.
          <br />
          Powerful Communication.
          <br />
          Meaningful Impact.
        </p>
        <div>
          <span className="footer-label">Connect with us</span>
          <a href="mailto:hello@pathik.in">hello@pathik.in</a>
          <a href="/contact">LinkedIn ↗</a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© 2026 PATHIK. All rights reserved.</span>
        <span>Political consulting & strategic communication</span>
      </div>
    </footer>
  );
}

export function InnerPage({
  eyebrow,
  title,
  accent,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  accent: string;
  intro: string;
  children: React.ReactNode;
}) {
  return (
    <main className="site-shell">
      <PathikHeader />
      <section
        className="inner-hero"
        style={{
          backgroundImage: `url(${bannerImage})`,
        }}
      >
        <div className="container">
          <p className="eyebrow light">
            <span /> {eyebrow}
          </p>
          <h1>
            {title}
            <br />
            <em>{accent}</em>
          </h1>
          <p>{intro}</p>
        </div>
      </section>
      {children}
      <PathikFooter />
    </main>
  );
}

export function ServicesPage() {
  return (
    <InnerPage
      eyebrow="What we do"
      title="Services built for"
      accent="public impact."
      intro="From the first question to the final result, PATHIK brings strategy, communication and execution into one clear frame."
    >
      <section className="section-pad services">
        <div className="container">
          <div className="services-grid">
            {serviceList.map(([Icon, title, body], i) => (
              <article className="service-card" key={title}>
                <div className="service-top">
                  <span className="service-index">0{i + 1}</span>
                  <Icon size={25} strokeWidth={1.45} />
                </div>
                <h3>{title}</h3>
                <p>{body}</p>
                <a className="card-link" href="/contact">
                  Discuss this service <ArrowUpRight size={15} />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="blue-band">
        <div className="container band-grid">
          <div className="band-number">01</div>
          <div>
            <p className="eyebrow light">
              <span /> The Pathik approach
            </p>
            <h2>
              Clarity before
              <br />
              <em>activity.</em>
            </h2>
          </div>
          <div className="band-copy">
            <p>We start with the right question, then build the right response around it.</p>
            <a className="button button-outline" href="/contact">
              Start a conversation <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </section>
    </InnerPage>
  );
}

export function AboutPage() {
  return (
    <InnerPage
      eyebrow="About PATHIK"
      title="Big-picture thinking."
      accent="Ground-level expertise."
      intro="We help political leaders and organisations turn complexity into a clear, credible path forward."
    >
      <section className="section-pad">
        <div className="container about-copy-grid">
          <div>
            <p className="eyebrow">
              <span /> Our point of view
            </p>
            <h2>
              Better questions make
              <br />
              <em>better politics.</em>
            </h2>
          </div>
          <div className="intro-copy">
            <p>
              PATHIK is a political consulting and strategic communication agency for leaders who
              want to make a meaningful difference.
            </p>
            <p>
              We bring together the rigour of research, the clarity of strategy and the power of
              communication to help ideas find their people.
            </p>
          </div>
        </div>
      </section>
      <section className="mission section-pad">
        <div className="container mission-grid">
          <div>
            <p className="eyebrow">
              <span /> What guides us
            </p>
            <h2>
              Purpose with
              <br />
              <em>perspective.</em>
            </h2>
            <div className="mission-columns">
              <div>
                <h3>Our mission</h3>
                <p>
                  To make political communication more thoughtful, more relevant and more human.
                </p>
              </div>
              <div>
                <h3>Our vision</h3>
                <p>A public life where better strategy makes meaningful progress possible.</p>
              </div>
            </div>
          </div>
          <div className="mission-panel">
            <span className="panel-kicker">PATHIK / 2026</span>
            <h3>
              Not just a campaign.
              <br />
              <em>A lasting point of view.</em>
            </h3>
            <span className="panel-mark">P</span>
          </div>
        </div>
      </section>
    </InnerPage>
  );
}

export function ContactPage() {
  return (
    <InnerPage
      eyebrow="Begin the conversation"
      title="Get a"
      accent="consultation."
      intro="Bring us the question you are asking. We will help you find the path forward."
    >
      <section className="section-pad contact-page">
        <div className="container contact-grid">
          <div>
            <p className="eyebrow">
              <span /> Tell us what matters
            </p>
            <h2>
              Let’s find the
              <br />
              <em>next right step.</em>
            </h2>
            <p className="intro-copy">
              Whether you are preparing for a campaign, shaping a public narrative or looking for a
              fresh perspective, our team is ready to listen.
            </p>
          </div>
          <form className="contact-form" onSubmit={(event) => event.preventDefault()}>
            <label>
              Name
              <input placeholder="Your name" />
            </label>
            <label>
              Email
              <input type="email" placeholder="you@example.com" />
            </label>
            <label>
              How can we help?
              <textarea rows={4} placeholder="Tell us a little about your brief" />
            </label>
            <button className="button button-blue" type="submit">
              Send enquiry <ArrowUpRight size={17} />
            </button>
          </form>
        </div>
      </section>
    </InnerPage>
  );
}

export function GenericPage({
  type,
}: {
  type: "campaigns" | "case-studies" | "our-work" | "insights";
}) {
  const content = {
    campaigns: [
      "Campaigns",
      "Campaigns that find",
      "their centre.",
      "A clear campaign is a confident campaign. Explore how PATHIK aligns people, message and movement.",
    ],
    "case-studies": [
      "Case studies",
      "Ideas in",
      "action.",
      "Selected work from strategy, research and communication mandates.",
    ],
    "our-work": [
      "Our work",
      "Built for the",
      "big picture.",
      "Different disciplines. One shared standard. See how our teams bring the full picture into focus.",
    ],
    insights: [
      "Insights",
      "A clearer view of",
      "public life.",
      "Thinking, observations and practical perspectives from the PATHIK team.",
    ],
  }[type];
  return (
    <InnerPage eyebrow={content[0]} title={content[1]} accent={content[2]} intro={content[3]}>
      <section className="section-pad">
        <div className="container placeholder-grid">
          <div className="placeholder-panel">
            <span>01</span>
            <h2>
              Listen closely.
              <br />
              <em>Move wisely.</em>
            </h2>
            <p>
              Good work begins with context. We bring the right people, questions and evidence into
              the room.
            </p>
          </div>
          <div className="placeholder-list">
            <div>
              <Check size={18} /> Strategy grounded in reality
            </div>
            <div>
              <Check size={18} /> Communication with purpose
            </div>
            <div>
              <Check size={18} /> Execution that keeps moving
            </div>
            <a className="button button-blue" href="/contact">
              Work with PATHIK <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </section>
    </InnerPage>
  );
}
