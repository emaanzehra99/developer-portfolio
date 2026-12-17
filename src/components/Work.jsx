
import React, { useEffect } from "react";
import "./Work.css";

const projects = [
  {
    number: "01",
    name: "IOTA World",
    type: "EDUCATION PLATFORM",
    description:
      "A digital home for an academic grooming and professional development platform.",
    detail: "A digital presence with purpose.",
    stack: "WEB DESIGN · DEVELOPMENT",
    image: "/images/projects/iota.jpg",
    url: "https://iota-world-website.vercel.app/",
    layout: "wide",
  },
  {
    number: "02",
    name: "NorthBridge Capital Advisors",
    type: "FINANCIAL SERVICES",
    description:
      "A professional digital experience for a capital advisory brand.",
    detail: "Clarity meets credibility.",
    stack: "WEB DESIGN · DEVELOPMENT",
    image: "/images/projects/northbridge.jpg",
    url: "https://northbridge-capital-advisors.vercel.app/",
    layout: "tall",
  },
  {
    number: "03",
    name: "Hira Asim",
    type: "PERSONAL BRAND",
    description:
      "A personal brand experience built around clarity, strategy, and visual storytelling.",
    detail: "A little personality, online.",
    stack: "BRANDING · WEB DEVELOPMENT",
    image: "/images/projects/hira.jpg",
    url: "https://hira-asim-web-concept.vercel.app/",
    layout: "tall",
  },
  {
    number: "04",
    name: "Miracle Agitan",
    type: "PERSONAL BRAND WEBSITE",
    description:
      "A tailored website concept giving a personal brand its own digital space.",
    detail: "A space of her own.",
    stack: "WEB DESIGN · DEVELOPMENT",
    image: "/images/projects/miracle.jpg",
    url: "https://miracle-agitan-website.vercel.app/",
    layout: "wide",
  },
  {
    number: "05",
    name: "Tomas Loucky",
    type: "PERSONAL BRAND",
    description:
      "A personality-led website connecting personal branding, podcasting, and storytelling.",
    detail: "Less noise. More meaning.",
    stack: "WEB DESIGN · DEVELOPMENT",
    image: "/images/projects/tomas.jpg",
    url: "https://tomas-website-rho.vercel.app/",
    layout: "half",
  },
  {
    number: "06",
    name: "Flower Bar NYC",
    type: "FLORAL BUSINESS",
    description:
      "A contemporary online experience for a floral brand and its arrangements.",
    detail: "Made for life's moments.",
    stack: "WEB DESIGN · DEVELOPMENT",
    image: "/images/projects/flower-bar.jpg",
    url: "https://flower-bar-nyc-five.vercel.app/",
    layout: "half",
  },
  {
    number: "07",
    name: "New York Floral Design Center",
    type: "E-COMMERCE CONCEPT",
    description:
      "A shopping experience built around thoughtful arrangements and product discovery.",
    detail: "A little joy in bloom.",
    stack: "WEB DESIGN · DEVELOPMENT",
    image: "/images/projects/nyc-floral.jpg",
    url: "https://nyc-floral-design-center.vercel.app/",
    layout: "wide",
  },
  {
    number: "08",
    name: "Qaseem",
    type: "COPYWRITER PORTFOLIO",
    description:
      "A conversion-focused portfolio for a VSL specialist and high-ticket copywriter.",
    detail: "Words with a purpose.",
    stack: "WEB DESIGN · DEVELOPMENT",
    image: "/images/projects/qaseem.jpg",
    url: "https://qaseem-portfolio-theta.vercel.app/",
    layout: "half",
  },
];

function ProjectSpread({ project, index }) {
  return (
    <article
      className={`project-spread project-spread--${project.layout}`}
      style={{ "--project-index": index }}
    >
      <a
        className="project-artwork"
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Visit ${project.name} live website`}
      >
        <div className="artwork-mat">
          <div className="artwork-image">
            <img
              src={project.image}
              alt={`${project.name} website preview`}
              loading="lazy"
            />
          </div>

          <span className="artwork-open" aria-hidden="true">
            <span>EXPLORE PROJECT</span>
            <span className="artwork-open-arrow">↗</span>
          </span>
        </div>
      </a>

      <div className="project-caption">
        <div className="project-caption-top">
          <span className="project-reference">
            PROJECT NO. {project.number}
          </span>
          <span className="project-category">{project.type}</span>
        </div>

        <div className="project-caption-main">
          <div className="project-name-wrap">
            <h3>{project.name}</h3>
            <span className="project-detail">{project.detail}</span>
          </div>

          <a
            className="project-arrow"
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.name}`}
          >
            ↗
          </a>
        </div>

        <div className="project-caption-bottom">
          <p>{project.description}</p>
          <span>{project.stack}</span>
        </div>
      </div>
    </article>
  );
}

export default function Work() {
  useEffect(() => {
    const elements = document.querySelectorAll(".project-spread");

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px",
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="work-section" id="work">
      <div className="work-paper">
        <header className="work-heading">
          <div className="work-eyebrow">
            <span className="work-eyebrow-star">✳</span>
            A RECORD OF THINGS MADE WITH INTENTION
          </div>

          <div className="work-title-row">
            <div>
              <h2>
                SELECTED
                <br />
                <span>WORK.</span>
              </h2>
            </div>

            <div className="work-heading-note">
              <span className="heading-note-line" />
              <p>
                ideas, translated
                <br />
                into experiences.
              </p>
              <span className="heading-note-signature">— Emaan</span>
            </div>
          </div>

          <div className="work-heading-bottom">
            <span>DESIGN JOURNAL / VOL. 01</span>
            <span>2026 — ONGOING</span>
          </div>
        </header>

        <div className="work-collection-intro">
          <span className="collection-index">THE COLLECTION</span>
          <p>
            Each project starts with a different idea.
            <br />
            Here's what they became.
          </p>
          <span className="collection-count">08 PIECES</span>
        </div>

        <div className="work-grid">
          {projects.map((project, index) => (
            <ProjectSpread
              key={project.number}
              project={project}
              index={index}
            />
          ))}
        </div>

        <footer className="work-footer">
          <span>END OF COLLECTION</span>
          <span>THE NEXT PAGE IS STILL BEING WRITTEN ✳</span>
        </footer>
      </div>
    </section>
  );
}
