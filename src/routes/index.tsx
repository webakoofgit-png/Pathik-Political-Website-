import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  BriefcaseBusiness,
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
import ctaImage from "../assets/cta.jpg";
import mobileBannerImage from "../assets/mobile banner 1.webp";
import pathikLogo from "../assets/pathik.png";
import whyPathikImage from "../assets/why pathik.png";
import bjpLogo from "../assets/political party logo/BJP.png";
import congressLogo from "../assets/political party logo/congress.png";
import ncpLogo from "../assets/political party logo/Ncp.png";
import rashtravadiLogo from "../assets/political party logo/rashtravadi.png";
import shivsenaTwoLogo from "../assets/political party logo/shibsena 2.png";
import shivsenaLogo from "../assets/political party logo/shivsena.png";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "PATHIK | Political Strategy & Communication" },
      {
        name: "description",
        content: "Strategic guidance, powerful communication and meaningful impact.",
      },
    ],
  }),
});

const navItems = ["About Us", "Services", "Campaigns", "Case Studies", "Our Work", "Insights"];
const services = [
  [
    BriefcaseBusiness,
    "Political Leader Branding",
    "Build a distinctive public identity that feels credible, consistent and ready for every platform.",
  ],
  [
    BarChart3,
    "DM Strategy & Planning",
    "Plan digital communication with clear goals, audiences and measurable direction.",
  ],
  [
    Globe2,
    "Social Media Management",
    "Keep your public conversation active, relevant and connected across social platforms.",
  ],
  [
    BriefcaseBusiness,
    "Website Development",
    "Create a strong, credible digital home for your public work and campaigns.",
  ],
  [
    MessageSquareText,
    "Online Advertisement",
    "Reach the right audiences with focused, effective digital advertising campaigns.",
  ],
  [
    ArrowDownRight,
    "Election Campaign Strategy",
    "Connect ground intelligence, campaign priorities and communication into one focused plan.",
  ],
] as const;
const team = [
  [
    "The Strategy Desk",
    "Political Strategy",
    "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=720&q=85",
    "A senior, cross-functional team that brings calm to complexity.",
  ],
  [
    "The Communications Desk",
    "Narrative & Media",
    "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=720&q=85",
    "Storytellers, designers and media thinkers shaping public meaning.",
  ],
  [
    "The Ground Team",
    "Research & Field",
    "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=720&q=85",
    "Listening closely, translating honestly, moving with the ground.",
  ],
] as const;
const cases = [
  [
    "Listening at the local level",
    "Voter research",
    "India",
    "https://images.unsplash.com/photo-1594736797933-d0e501ba2fe6?auto=format&fit=crop&w=1200&q=85",
    "Building a sharper picture of what communities need, expect and remember.",
  ],
  [
    "A campaign with a clear centre",
    "Integrated campaign",
    "North India",
    "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=1200&q=85",
    "Aligning field, media and message around one coherent public promise.",
  ],
  [
    "Making the message travel",
    "Digital & creative",
    "India",
    "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=85",
    "A modern communications system that kept the conversation moving.",
  ],
] as const;
const stats = ["Campaigns managed", "Projects delivered", "Creative assets", "Years of experience"];
const partyLogos = [
  [bjpLogo, "BJP"],
  [congressLogo, "Congress"],
  [ncpLogo, "NCP"],
  [rashtravadiLogo, "Rashtravadi Congress"],
  [shivsenaTwoLogo, "Shiv Sena"],
  [shivsenaLogo, "Shiv Sena"],
] as const;
const clients = [
  ["Maruti (Abba) Tupe", "Nagar Sevak"],
  ["Sanjay Jagtap", "Saswad, Phursungi & Jejuri Nagar Palika — 2026"],
  ["Mauji Yadav", "Panchayat Samitee"],
  ["Mayur Jagtap", "Yuva Sena Samanvayak, Pune — Baramati Lok Sabha"],
] as const;

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  return (
    <main className="site-shell">
      <header className="site-header">
        <a className="logo-link" href="/" aria-label="PATHIK home">
          <img
            className="pathik-logo"
            src={pathikLogo}
            alt="PATHIK - Your Political Communication Excellence"
          />
        </a>
        <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Primary navigation">
          <a href="/" className="active">
            Home
          </a>
          {navItems.map((item) =>
            item === "Services" ? (
              <div className={servicesOpen ? "nav-dropdown is-open" : "nav-dropdown"} key={item}>
                <a
                  href="/services"
                  className="nav-dropdown-trigger"
                  onClick={(event) => {
                    if (window.innerWidth <= 680) {
                      event.preventDefault();
                      setServicesOpen((open) => !open);
                    }
                  }}
                >
                  Services <ChevronDown size={13} />
                </a>
                <div className="nav-dropdown-menu">
                  {services.map(([, title]) => (
                    <a href="/services" key={title}>
                      {title}
                    </a>
                  ))}
                </div>
              </div>
            ) : (
              <a href={`/${item.toLowerCase().replaceAll(" ", "-")}`} key={item}>
                {item}
                {["Campaigns", "Insights"].includes(item) && <ChevronDown size={13} />}
              </a>
            ),
          )}
          <a href="/contact" className="nav-contact">
            Contact <ArrowUpRight size={14} />
          </a>
        </nav>
        <div className="header-social-links" aria-label="Social links">
          <a href="#contact" className="header-social-link instagram-link" aria-label="Instagram">
            <Instagram size={21} strokeWidth={1.8} />
          </a>
          <a href="#contact" className="header-social-link linkedin-link" aria-label="LinkedIn">
            <Linkedin size={21} strokeWidth={1.8} />
          </a>
          <a href="#contact" className="header-social-link facebook-link" aria-label="Facebook">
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
      <section className="hero" id="top">
        <div className="hero-image" style={{ backgroundImage: `url(${bannerImage})` }} />
        <div
          className="hero-image-mobile"
          style={{ backgroundImage: `url(${mobileBannerImage})` }}
        />
        <div className="hero-scrim" />
        <div className="hero-content container">
          <p className="eyebrow light">
            <span /> Strategic communication for public life
          </p>
          <h1>
            Your Path to
            <br />
            <em>Political Success.</em>
          </h1>
          <p className="hero-subtitle">
            Strategic Guidance. Powerful Communication.
            <br />
            Meaningful Impact.
          </p>
          <div className="hero-actions">
            <a className="button button-blue" href="/contact">
              Talk to our team <ArrowUpRight size={17} />
            </a>
            <a className="text-link light-link" href="/services">
              Explore our work <ArrowDownRight size={17} />
            </a>
          </div>
        </div>
      </section>
      <section
        className="party-logo-carousel"
        aria-label="Campaign experience across political landscapes"
      >
        <div className="container party-logo-carousel-inner">
          <div className="party-carousel-stage">
            <div className="party-carousel-track">
              {[...partyLogos, ...partyLogos].map(([logo, name], index) => (
                <div className="party-carousel-card" key={`${name}-${index}`}>
                  <img className="party-carousel-logo" src={logo} alt={`${name} logo`} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="clients-section section-pad clients-before" id="clients">
        <div className="container">
          <div className="section-heading-row clients-heading">
            <div>
              <p className="eyebrow"><span /> Our clients</p>
              <h2>People we have <em>worked with.</em></h2>
            </div>
            <p className="section-note">Trusted partnerships built through strategy, communication and meaningful public work.</p>
          </div>
          <div className="clients-grid">
            {clients.map(([name, role], index) => (
              <article className="client-card" key={name}>
                <span className="client-index">0{index + 1}</span>
                <h3>{name}</h3>
                <p>{role}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="strategy section-pad strategy-later">
        <div className="container strategy-grid">
          <div className="strategy-image">
            <img
              src="https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?auto=format&fit=crop&w=1100&q=85"
              alt="People gathered in a civic discussion"
            />
            <span className="image-caption">Insight begins with listening.</span>
          </div>
          <div className="strategy-copy">
            <p className="eyebrow"><span /> Why Pathik</p>
            <h2>Strategic Guidance<br />for <em>Political Solutions.</em></h2>
            <p>
              Public life is layered. The answer rarely lives in one channel, one constituency or
              one moment. PATHIK connects the dots — so your strategy is grounded, your narrative is
              clear and your team knows what to do next.
            </p>
            <a className="button button-blue" href="#contact">Work with us <ArrowUpRight size={17} /></a>
          </div>
        </div>
      </section>
      <section className="intro section-pad" id="about-us">
        <div className="container intro-grid">
          <div className="intro-photo">
            <img src={whyPathikImage} alt="PATHIK office and political strategy leader" />
          </div>
          <div className="intro-copy intro-copy-featured">
            <p className="eyebrow">
              <span /> About Pathik
            </p>
            <h2>
              Big-picture thinking.
              <br />
              <em>Ground-level expertise.</em>
            </h2>
            <div className="intro-copy-body">
              <p>
                PATHIK is a political consulting and strategic communication agency for leaders who
                want to make a meaningful difference.
              </p>
              <p>
                We bring together the rigour of research, the clarity of strategy and the power of
                communication to help ideas find their people.
              </p>
            </div>
            <a className="text-link" href="#services">
              Know PATHIK <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>
      <section className="services services-showcase section-pad" id="services">
        <div className="container">
          <div className="services-showcase-heading">
            <p className="eyebrow light">
              <span /> What we do
            </p>
            <h2>
              Services <em>Offered</em>
            </h2>
          </div>
          <div className="services-showcase-grid">
            <div className="services-showcase-column">
              {services.slice(0, 3).map(([Icon, title, body], index) => (
                <article className="service-showcase-item" key={title}>
                  <div className="service-showcase-icon">
                    <span className="service-showcase-icon-number">0{index + 1}</span>
                  </div>
                  <div>
                    <h3>{title}</h3>
                    <p>{body}</p>
                  </div>
                </article>
              ))}
            </div>
            <div className="service-showcase-center" aria-hidden="true">
              <img className="service-showcase-logo" src={pathikLogo} alt="PATHIK" />
            </div>
            <div className="services-showcase-column">
              {services.slice(3).map(([Icon, title, body], index) => (
                <article className="service-showcase-item" key={title}>
                  <div className="service-showcase-icon">
                    <span className="service-showcase-icon-number">0{index + 4}</span>
                  </div>
                  <div>
                    <h3>{title}</h3>
                    <p>{body}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="strategy section-pad">
        <div className="container strategy-grid">
          <div className="strategy-image">
            <img
              src="https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?auto=format&fit=crop&w=1100&q=85"
              alt="People gathered in a civic discussion"
            />
            <span className="image-caption">Insight begins with listening.</span>
          </div>
          <div className="strategy-copy">
            <p className="eyebrow">
              <span /> Why Pathik
            </p>
            <h2>
              Strategic Guidance
              <br />
              for <em>Political Solutions.</em>
            </h2>
            <p>
              Public life is layered. The answer rarely lives in one channel, one constituency or
              one moment. PATHIK connects the dots — so your strategy is grounded, your narrative is
              clear and your team knows what to do next.
            </p>
            <a className="button button-blue" href="#contact">
              Work with us <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </section>
      <section className="clients-section section-pad clients-after">
        <div className="container">
          <div className="section-heading-row clients-heading">
            <div>
              <p className="eyebrow"><span /> Our clients</p>
              <h2>People we have <em>worked with.</em></h2>
            </div>
            <p className="section-note">Trusted partnerships built through strategy, communication and meaningful public work.</p>
          </div>
          <div className="clients-grid">
            {clients.map(([name, role], index) => (
              <article className="client-card" key={`after-${name}`}>
                <span className="client-index">0{index + 1}</span>
                <h3>{name}</h3>
                <p>{role}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section
        className="contact-banner"
        id="contact"
        style={{ backgroundImage: `url(${ctaImage})` }}
      >
        <div className="contact-overlay" />
        <div className="container contact-content">
          <p className="eyebrow light">
            <span /> Begin the conversation
          </p>
          <h2>
            Get a <em>Consultation.</em>
          </h2>
          <p>Bring us the question you are asking. We will help you find the path forward.</p>
          <a className="button button-yellow" href="mailto:hello@pathik.in">
            Start a conversation <ArrowUpRight size={17} />
          </a>
        </div>
      </section>
      <footer className="site-footer">
        <div className="container footer-top footer-legacy">
          <a className="logo-link footer-logo-link" href="#top">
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
            <a href="#contact">LinkedIn ↗</a>
          </div>
        </div>
        <div className="container footer-top footer-modern">
          <div className="footer-brand">
            <a className="logo-link footer-logo-link" href="#top">
              <img className="pathik-logo" src={pathikLogo} alt="PATHIK" />
            </a>
            <p>Strategic guidance. Powerful communication. Meaningful impact.</p>
            <div className="footer-socials">
              <a href="#contact" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="#contact" aria-label="Facebook">
                <Facebook size={18} />
              </a>
              <a href="mailto:hello@pathik.in" aria-label="Email">
                @
              </a>
            </div>
          </div>
          <div className="footer-column">
            <h3>Services</h3>
            <a href="#services">Political Leader Branding</a>
            <a href="#services">DM Strategy & Planning</a>
            <a href="#services">Social Media Management</a>
            <a href="#services">Website Development</a>
            <a href="#services">Election Campaign Strategy</a>
          </div>
          <div className="footer-column">
            <h3>Explore</h3>
            <a href="#top">Home</a>
            <a href="/about-us">About Us</a>
            <a href="/services">Services</a>
            <a href="/case-studies">Case Studies</a>
            <a href="/insights">Insights</a>
          </div>
          <div className="footer-column">
            <h3>Resources</h3>
            <a href="/our-work">Our Work</a>
            <a href="/campaigns">Campaigns</a>
            <a href="/insights">Insights</a>
            <a href="/contact">Get in touch</a>
          </div>
          <div className="footer-column footer-contact">
            <h3>Get in touch</h3>
            <p>
              <strong>Email:</strong> <a href="mailto:hello@pathik.in">hello@pathik.in</a>
            </p>
            <p>
              <strong>Phone:</strong> <a href="tel:+919876543210">+91 98765 43210</a>
            </p>
            <p>
              <strong>Address:</strong> Pune, Maharashtra, India
            </p>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© 2026 PATHIK. All rights reserved.</span>
          <span>Political consulting & strategic communication</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </main>
  );
}
