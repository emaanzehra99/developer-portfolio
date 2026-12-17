
import React from "react";
import "./Services.css";

const services = [
    {
        number: "01",
        title: "WEB DEVELOPMENT",
        intro: "your idea deserves a proper digital home.",
        description:
            "I build thoughtful, responsive websites that help businesses establish their presence and make a stronger first impression.",
        items: [
            "Custom website development",
            "Landing pages & business websites",
            "Website redesigns",
            "Responsive web experiences"
        ],
        tag: "FROM IDEA TO A SCREEN",
        doodle: "✳",
        note: "let's make it click.",
        className: "service-card-web"
    },
    {
        number: "02",
        title: "AI-POWERED DEVELOPMENT",
        intro: "let's make your digital ideas smarter.",
        description:
            "From intelligent features to AI integrations, I bring practical AI capabilities into digital products and experiences.",
        items: [
            "AI-powered features & applications",
            "OpenAI, Gemini & Claude integrations",
            "API integrations",
            "AI-powered website analysis"
        ],
        tag: "A LITTLE MORE INTELLIGENCE",
        doodle: "✧",
        note: "smart ideas, built.",
        className: "service-card-ai"
    },
    {
        number: "03",
        title: "COPYWRITING",
        intro: "because words do more than fill a page.",
        description:
            "I write purposeful website and sales copy that communicates your value, connects with your audience and guides them towards action.",
        items: [
            "Website & landing page copy",
            "Sales and direct-response copy",
            "Brand messaging",
            "Product & service descriptions"
        ],
        tag: "GIVE YOUR BRAND A VOICE",
        doodle: "✎",
        note: "every word has a job.",
        className: "service-card-copy"
    },
    {
        number: "04",
        title: "CONTENT & CREATIVE",
        intro: "ideas need somewhere to go.",
        description:
            "I help shape clear, engaging content that gives your brand a consistent voice across its digital presence.",
        items: [
            "Social media content",
            "Blog & website content",
            "Digital communication",
            "Creative content direction"
        ],
        tag: "MAKE YOUR IDEAS VISIBLE",
        doodle: "✦",
        note: "create with intention.",
        className: "service-card-creative"
    }
];

function handleServiceMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();

    e.currentTarget.style.setProperty(
        "--mouse-x",
        `${e.clientX - rect.left}px`
    );

    e.currentTarget.style.setProperty(
        "--mouse-y",
        `${e.clientY - rect.top}px`
    );
}

function ServiceCard({ service, index }) {
    return (
        <article
            className={`service-card ${service.className}`}
            onMouseMove={handleServiceMouseMove}
            style={{ "--card-index": index }}
        >
            <div className="service-card-paper">

                <div className="service-card-top">
                    <span className="service-number">
                        {service.number} /
                    </span>

                    <span className="service-card-doodle" aria-hidden="true">
                        {service.doodle}
                    </span>
                </div>

                <h3>{service.title}</h3>

                <p className="service-card-intro">
                    {service.intro}
                </p>

                <span className="service-card-rule" aria-hidden="true" />

                <div className="service-card-details">
                    <p className="service-description">
                        {service.description}
                    </p>

                    <ul>
                        {service.items.map((item, itemIndex) => (
                            <li key={itemIndex}>
                                <span aria-hidden="true">↳</span>
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="service-card-bottom">
                    <span className="service-card-tag">
                        {service.tag}
                    </span>

                    <span className="service-card-arrow" aria-hidden="true">
                        ↗
                    </span>
                </div>

                <span className="service-card-note">
                    {service.note}
                </span>
            </div>

            <span className="service-card-shadow" aria-hidden="true" />
        </article>
    );
}

export default function Services() {
    return (
        <section className="services-section" id="services">
            <div className="services-inner">

                <header className="services-heading">
                    <span className="services-eyebrow">
                        <span aria-hidden="true">✳</span>
                        A LITTLE BIT OF WHAT I DO
                    </span>

                    <h2>
                        WHAT I CAN DO
                        <br />
                        <span>FOR YOU.</span>
                    </h2>

                    <p>
                        different skills, one goal:
                        <br className="services-desktop-break" />
                        making your digital presence work harder.
                    </p>

                    <span className="services-heading-doodle" aria-hidden="true">
                        ✧
                    </span>
                </header>

                <div className="services-wall">

                    <span className="wall-doodle wall-doodle-one" aria-hidden="true">
                        ✳
                    </span>

                    <span className="wall-doodle wall-doodle-three" aria-hidden="true">
                        ✧
                    </span>

                    <div className="services-grid">
                        {services.map((service, index) => (
                            <ServiceCard
                                key={service.number}
                                service={service}
                                index={index}
                            />
                        ))}
                    </div>

                    <div className="services-wall-caption">
                        <span>FOUR WAYS TO GET THINGS MOVING.</span>
                        <span>MADE WITH INTENTION. ✳</span>
                    </div>
                </div>

                <div className="services-cta">
                    <div className="services-cta-copy">
                        <span>HAVE SOMETHING IN MIND?</span>

                        <h3>
                            Let's make it happen.
                        </h3>

                        <p>
                            Every project has its own needs.
                            Tell me what you're working on and
                            let's figure out how I can help.
                        </p>
                    </div>

                    <a
                        href="https://www.linkedin.com/in/syeda-emaan-zehra/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="nav-cta services-contact-link"
                    >
                        DM ME

                        <svg
                            className="cta-arrow doodle-arrow"
                            viewBox="0 0 40 30"
                            fill="none"
                            aria-hidden="true"
                        >
                            <path
                                d="M3 15 C12 13, 22 14, 34 8 M25 3 L35 8 L29 18"
                                stroke="currentColor"
                                strokeWidth="2.2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </a>
                </div>

                <footer className="services-footer">
                    <span>NO ONE-SIZE-FITS-ALL PROJECTS.</span>
                    <span>LET'S FIND WHAT WORKS FOR YOU. ✳</span>
                </footer>

            </div>
        </section>
    );
}
