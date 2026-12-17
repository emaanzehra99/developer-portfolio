
import React from "react";
import "./Footer.css";

const footerLinks = [
    { label: "ABOUT", href: "#about" },
    { label: "WORK", href: "#work" },
    { label: "SERVICES", href: "#services" },
    { label: "CLIENTS", href: "#clients" },
    { label: "FAQs", href: "#faqs" },
];

export default function Footer() {
    return (
        <footer className="site-footer" id="footer">
            <div className="footer-inner">

                <div className="footer-topline">
                    <span>EMAAN ZEHRA</span>
                    <span>THE LAST PAGE</span>
                </div>

                <div className="footer-main">
                    <div className="footer-heading">
                        <h2>
                            You've reached
                            <br />
                            <span>the last page.</span>
                        </h2>

                        <p className="footer-custom-copy">
                            i hope you found something here that made you curious, gave you an idea, or made you want to build something of your own.

i've got plenty more ideas scribbled in this notebook, and i'd love to hear about yours.

so, don't be a stranger. let's make something worth putting on the internet. ♡
                        </p>
                    </div>

                    <a
                        href="https://www.linkedin.com/in/syeda-emaan-zehra/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="nav-cta footer-contact-link"
                    >
                        BOOK A 1:1 CALL WITH ME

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

                <div className="footer-middle">
                    <a href="#home" className="footer-wordmark">
                        EMAAN<span>.</span>
                    </a>

                    <span className="footer-positioning">
                        WEB DEVELOPMENT + AI
                    </span>

                    <a
                        href="mailto:ezdeveloperscompany@gmail.com"
                        className="footer-email"
                    >
                        ezdeveloperscompany@gmail.com
                    </a>
                </div>

                <div className="footer-bottom">
                    <span>© {new Date().getFullYear()} EMAAN ZEHRA</span>

                    <nav aria-label="Footer navigation">
                        {footerLinks.map((link) => (
                            <a href={link.href} key={link.href}>
                                {link.label}
                            </a>
                        ))}
                    </nav>

                    <a href="#home" className="footer-back-top">
                        BACK TO TOP ↑
                    </a>
                </div>

            </div>
        </footer>
    );
}
