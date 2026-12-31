import {
  ArrowUp,
  ArrowUpRight,
  BarChart3,
  BriefcaseBusiness,
  Check,
  Facebook,
  Globe2,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MessageSquareText,
  Phone,
  X,
} from "lucide-react";
import { useState } from "react";
import bannerImage from "../assets/banner main.webp";
import pathikLogo from "../assets/pathik.png";
import aboutPageImage from "../assets/about page.webp";
import founderImage from "../assets/founders/malhar pandey.jpeg";
import vikramFounderImage from "../assets/why pathik.png";
import serviceBreadcrumbImage from "../assets/service breadcrumb.webp";
import breadcrumbImage from "../assets/1200 by 600.webp";
import mobileBreadcrumbImage from "../assets/breadcrumbb.webp";
import caseStudyBreadcrumbImage from "../assets/casestudy breadcrumb.webp";
import workBreadcrumbImage from "../assets/work breadcrumb.webp";
import contactBreadcrumbImage from "../assets/contact breadcrumb.webp";
import dmStrategyImage from "../assets/service/DM Strategy & Planning.webp";
import onlineAdvertisementImage from "../assets/service/Online Advertisement.webp";
import socialMediaImage from "../assets/service/Social Media Management.webp";
import websiteDevelopmentImage from "../assets/service/Website Development.webp";

const navItems = [
  ["About Us", "/about-us"],
  ["Services", "/services"],
  ["Case Studies", "/case-studies"],
  ["Our Work", "/our-work"],
] as const;

const serviceList = [
  [
    BarChart3,
    "Political Intelligence & Research",
    "Understand the political landscape through constituency research, issue mapping, stakeholder inputs and structured public sentiment insights.",
    dmStrategyImage,
  ],
  [BarChart3, "Data Analytics & Insights", "Turn electoral, survey and field data into clear dashboards, reports and actionable insights for sharper decisions.", dmStrategyImage],
  [BriefcaseBusiness, "Electoral Campaign Management", "Plan, coordinate and optimise every moving part of an election campaign across constituencies, teams and timelines.", websiteDevelopmentImage],
  [Globe2, "Ground Intelligence & Field Operations", "Bring the voice of the ground into strategy with booth-level feedback, field research, local issue tracking and rapid reporting.", socialMediaImage],
  [MessageSquareText, "Political Communication & Narrative", "Shape a clear public narrative through message architecture, speech inputs, issue positioning and region-specific communication.", onlineAdvertisementImage],
  [Globe2, "Digital & Social Media Campaigns", "Build a consistent digital presence with content planning, platform strategy, social listening, community engagement and performance tracking.", socialMediaImage],
  [
    BarChart3,
    "Media Monitoring & Reputation",
    "Track the conversation across print, television and digital media, identify emerging narratives and respond with clarity and speed.",
    onlineAdvertisementImage,
  ],
  [
    BriefcaseBusiness,
    "Governance Feedback & Advisory",
    "Create feedback systems that help leaders understand public needs, measure delivery and stay connected to citizens after the election.",
    websiteDevelopmentImage,
  ],
  [
    MessageSquareText,
    "Policy Formulation & Analysis",
    "Translate research and public priorities into practical policy ideas, briefs and communication that people can understand and trust.",
    dmStrategyImage,
  ],
  [
    Globe2,
    "Events & Public Outreach",
    "Design and execute meaningful public engagements, meetings and outreach programmes that build visibility and real community connection.",
    socialMediaImage,
  ],
  [
    BriefcaseBusiness,
    "Candidate Branding & Digital Presence",
    "Build a credible, distinctive public identity across websites, social platforms, campaigns and every important public touchpoint.",
    websiteDevelopmentImage,
  ],
  [
    MessageSquareText,
    "Online Advertising & Performance",
    "Reach the right audiences with focused digital campaigns, creative testing and performance-led optimisation that drives meaningful action.",
    onlineAdvertisementImage,
  ],
] as const;

export function PathikHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const currentPath = typeof window !== "undefined" ? window.location.pathname : "";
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
        <a href="/" className={currentPath === "/" ? "active" : undefined}>Home</a>
        {navItems.map(([label, path]) => (
          <a href={path} className={currentPath === path ? "active" : undefined} key={path}>
            {label}
          </a>
        ))}
        <a href="/contact" className={`nav-contact${currentPath === "/contact" ? " active" : ""}`}>
          Contact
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
      <div className="container footer-top footer-legacy">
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
      <div className="container footer-top footer-modern">
        <div className="footer-brand">
          <a className="logo-link footer-logo-link" href="/">
            <img className="pathik-logo" src={pathikLogo} alt="PATHIK" />
          </a>
          <p>Strategic guidance. Powerful communication. Meaningful impact.</p>
          <div className="footer-socials">
            <a href="/contact" aria-label="Instagram"><Instagram size={20} /></a>
            <a href="/contact" aria-label="Facebook"><Facebook size={18} /></a>
            <a href="/contact" aria-label="LinkedIn"><Linkedin size={18} /></a>
          </div>
        </div>
        <div className="footer-column">
          <h3>Services</h3>
          <a href="/services">Political Leader Branding</a>
          <a href="/services">DM Strategy & Planning</a>
          <a href="/services">Social Media Management</a>
          <a href="/services">Website Development</a>
          <a href="/services">Election Campaign Strategy</a>
        </div>
        <div className="footer-column">
          <h3>Explore</h3>
          <a href="/">Home</a>
          <a href="/about-us">About Us</a>
          <a href="/services">Services</a>
          <a href="/case-studies">Case Studies</a>
        </div>
        <div className="footer-column">
          <h3>Resources</h3>
          <a href="/our-work">Our Work</a>
          <a href="/contact">Get in touch</a>
        </div>
        <div className="footer-column footer-contact">
          <h3>Get in touch</h3>
          <p><strong>Email:</strong> <a href="mailto:hello@pathik.in">hello@pathik.in</a></p>
          <p><strong>Phone:</strong> <a href="tel:+917517018080">+91 751 701 8080</a></p>
          <p><strong>Address:</strong> 1st Floor, Anand Complex, Pune - Solapur Rd, near Ambika Jewellers, Loni Kalbhor, Pune, Maharashtra 412201</p>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© 2026 PATHIK. All rights reserved.</span>
        <span>Political consulting & strategic communication</span>
        <a href="#top">Back to top <ArrowUp className="back-to-top-arrow" /></a>
      </div>
    </footer>
  );
}

export function InnerPage({
  eyebrow,
  title,
  accent,
  intro,
  hideHeroImage = false,
  breadcrumbImage,
  hideHeroText = false,
  breadcrumbTitle,
  children,
}: {
  eyebrow: string;
  title: string;
  accent: string;
  intro: string;
  hideHeroImage?: boolean;
  breadcrumbImage?: string;
  hideHeroText?: boolean;
  breadcrumbTitle?: string;
  children: React.ReactNode;
}) {
  return (
    <main className="site-shell">
      <PathikHeader />
      <section
        className={hideHeroText ? "inner-hero image-only" : "inner-hero"}
        style={
          hideHeroImage
            ? undefined
            : { backgroundImage: `url(${breadcrumbImage ?? bannerImage})` }
        }
      >
        {breadcrumbTitle ? (
          <h1 className="inner-breadcrumb-title">
            {breadcrumbTitle === "CASE STUDIES" ? (
              <>
                <span>CASE</span> <em>STUDIES</em>
              </>
            ) : breadcrumbTitle === "SERVICES" ? (
              <>
                <span>SERVICE</span><span>S</span>
              </>
            ) : breadcrumbTitle === "OUR WORK" ? (
              <>
                <span>OUR</span> <em>WORK</em>
              </>
            ) : (
              breadcrumbTitle
            )}
          </h1>
        ) : !hideHeroText && (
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
        )}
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
      breadcrumbImage={serviceBreadcrumbImage}
      hideHeroText
      breadcrumbTitle="SERVICES"
    >
      <section className="section-pad services">
        <div className="container">
          <div className="services-grid">
            {serviceList.map(([, title, body, image]) => (
              <article className="service-card" key={title}>
                <div className="service-card-image">
                  <img src={image} alt={`${title} service`} />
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
    </InnerPage>
  );
}

export function AboutPage() {
  return (
    <main className="site-shell">
      <PathikHeader />
      <section
        className="inner-hero about-breadcrumb"
        style={{
          backgroundImage: `url(${breadcrumbImage})`,
          ["--mobile-breadcrumb-image" as string]: `url(${mobileBreadcrumbImage})`,
        }}
      >
        <div className="container">
          <h1 className="inner-breadcrumb-title">
            <span>ABOUT</span> <em>PATHIK</em>
          </h1>
        </div>
      </section>
      <section className="about-page-section">
        <div className="container">
          <div className="about-feature-grid">
            <div className="about-feature-copy">
              <h2>
                <span className="heading-dark">What</span>{" "}
                <span className="heading-blue">Drives Us</span>
              </h2>
              <p>
                We believe every strong public presence begins with understanding. At PATHIK, we
                combine thoughtful research, clear strategy and creative communication to help
                leaders and organisations communicate with confidence and purpose.
              </p>
              <p className="drives-subtitle">Our approach is built on three principles:</p>
              <div className="principles-grid">
                <article className="principle-card">
                  <span>01</span>
                  <h3>Understand</h3>
                  <p>Listen, research and understand the ground reality.</p>
                </article>
                <article className="principle-card">
                  <span>02</span>
                  <h3>Strategise</h3>
                  <p>Develop clear, focused communication strategies.</p>
                </article>
                <article className="principle-card">
                  <span>03</span>
                  <h3>Communicate</h3>
                  <p>Bring ideas to life through creative and meaningful execution.</p>
                </article>
              </div>
            </div>
            <div className="about-feature-image">
              <img src={aboutPageImage} alt="PATHIK political communication team" />
            </div>
          </div>
        </div>
      </section>
      <section className="mission section-pad">
        <div className="container mission-cards-wrap">
          <div className="mission-cards">
            <article className="mission-card mission-card-primary">
              <div>
                <h3>Our Mission</h3>
                <p className="mission-card-description">
                  To make political communication more thoughtful, relevant and human through clear
                  strategy and meaningful storytelling.
                </p>
              </div>
            </article>
            <article className="mission-card mission-card-secondary">
              <div>
                <h3>Our Vision</h3>
                <p className="mission-card-description">
                  To be a trusted partner for leaders and organisations, creating clearer public
                  conversations and meaningful progress.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section className="founder-section section-pad">
        <div className="container founder-grid founder-grid-reverse">
          <div className="founder-copy">
            <p className="eyebrow">Co-founder of PATHIK</p>
            <h2>Vikram <em>Gaikwad</em></h2>
            <p>
              Vikram Gaikwad is the co-founder of PATHIK. He brings a grounded understanding of
              people, politics and communication, helping turn strategic thinking into meaningful
              public impact.
            </p>
            <p>
              His experience and perspective continue to strengthen the agency's approach to clear,
              confident and purposeful public communication.
            </p>
          </div>
          <div className="founder-image">
            <img src={vikramFounderImage} alt="Vikram Gaikwad" />
          </div>
        </div>
      </section>
      <section className="founder-section section-pad">
        <div className="container founder-grid">
          <div className="founder-copy">
            <p className="eyebrow">Founder of PATHIK</p>
            <h2>Malhar <em>Pandey</em></h2>
            <p>
              Malhar Pandey is the founder of PATHIK, a political strategy and communication
              agency built to help leaders and organisations find clarity, confidence and purpose
              in public life.
            </p>
            <p>
              With a grounded understanding of people, politics and communication, he brings
              strategy and meaningful execution together to create lasting public impact.
            </p>
          </div>
          <div className="founder-image">
            <img src={founderImage} alt="Malhar Pandey, founder of PATHIK" />
          </div>
        </div>
      </section>
      <PathikFooter />
    </main>
  );
}

export function ContactPage() {
  return (
    <InnerPage
      eyebrow="Begin the conversation"
      title="Get a"
      accent="consultation."
      intro="Bring us the question you are asking. We will help you find the path forward."
      breadcrumbImage={contactBreadcrumbImage}
      hideHeroText
      breadcrumbTitle="CONTACT"
    >
      <section className="section-pad contact-page">
        <div className="container contact-info-grid">
          <article className="contact-info-card">
            <div className="contact-info-icon"><MapPin size={25} /></div>
            <h3>Our Office</h3>
            <p>1st Floor, Anand Complex, Pune - Solapur Rd, near Ambika Jewellers, Loni Kalbhor, Pune, Maharashtra 412201</p>
            <a href="https://www.google.com/maps/search/?api=1&query=1st+Floor+Anand+Complex+Pune+Solapur+Road+Loni+Kalbhor+Pune+Maharashtra+412201" target="_blank" rel="noreferrer">View on Map</a>
          </article>
          <article className="contact-info-card">
            <div className="contact-info-icon"><Phone size={25} /></div>
            <h3>Call Us</h3>
            <p>For immediate assistance and project enquiries</p>
            <a href="tel:+917517018080">+91 751 701 8080</a>
          </article>
          <article className="contact-info-card">
            <div className="contact-info-icon"><Mail size={25} /></div>
            <h3>Email Us</h3>
            <p>Send us your project details and requirements</p>
            <a href="mailto:hello@pathik.in">hello@pathik.in</a>
          </article>
        </div>
        <div className="container contact-lower-grid">
          <div className="contact-form-shell">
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
            <p className="contact-address">
              <strong>Address:</strong> 1st Floor, Anand Complex, Pune - Solapur Rd, near Ambika
              Jewellers, Loni Kalbhor, Pune, Maharashtra 412201
            </p>
          </div>
          <form className="contact-form" onSubmit={(event) => event.preventDefault()}>
            <h2>Get in Touch</h2>
            <p>Tell us about your political communication goals and our team will get back to you.</p>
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
          <aside className="contact-map-card">
            <h2>Find Us</h2>
            <p>Visit our office for detailed project discussions and consultations.</p>
            <iframe
              title="PATHIK office location"
              src="https://www.google.com/maps?q=1st+Floor+Anand+Complex+Pune+Solapur+Road+Loni+Kalbhor+Pune+Maharashtra+412201&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="contact-map-note">
              <MapPin size={18} />
              <div>
                <h3>Directions</h3>
                <p>1st Floor, Anand Complex, Pune - Solapur Rd, near Ambika Jewellers, Loni Kalbhor, Pune, Maharashtra 412201</p>
              </div>
            </div>
          </aside>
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
    <InnerPage
      eyebrow={content[0]}
      title={content[1]}
      accent={content[2]}
      intro={content[3]}
      breadcrumbImage={
        type === "case-studies"
          ? caseStudyBreadcrumbImage
          : type === "our-work"
            ? workBreadcrumbImage
            : undefined
      }
      hideHeroText={type === "case-studies" || type === "our-work"}
      breadcrumbTitle={
        type === "case-studies" ? "CASE STUDIES" : type === "our-work" ? "OUR WORK" : undefined
      }
    >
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
