
import DoodleArrow from "./DoodleArrow";
import { useEffect, useState } from "react";
import "./Navbar.css";

const links = [
  { label: "ABOUT", href: "#about" },
  { label: "WORK", href: "#work" },
  { label: "SERVICES", href: "#services" },
  { label: "MY CLIENTS", href: "#clients" },
  { label: "FAQs", href: "#faqs" },
];

export default function Navbar({ theme, setTheme }) {
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  const handleNavigate = (section) => {
    setActive(section.replace("#", "") || "home");
    setMenuOpen(false);
  };


  // Detect the section currently being viewed
  useEffect(() => {
    const sectionIds = [
      "home",
      "about",
      "work",
      "services",
      "clients",
      "faqs"
    ];

    const updateActiveSection = () => {
      const activationLine = window.innerHeight * 0.35;
      let currentSection = "home";

      sectionIds.forEach((id) => {
        const section = document.getElementById(id);

        if (!section) return;

        const rect = section.getBoundingClientRect();

        if (rect.top <= activationLine) {
          currentSection = id;
        }
      });

      setActive(currentSection);
    };

    updateActiveSection();

    window.addEventListener("scroll", updateActiveSection, {
      passive: true
    });

    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);


  return (
    <header className="notebook-nav">
      <div className="nav-paper">

        <a
          href="#home"
          className="nav-wordmark"
          onClick={() => handleNavigate("#home")}
        >
          EMAAN<span>.</span>
        </a>

        <nav className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
          {links.map((link) => {
            const section = link.href.slice(1);
            const isActive = active === section;

            return (
              <a
                key={link.href}
                href={link.href}
                className={`nav-link ${isActive ? "nav-active" : ""}`}
                onClick={() => handleNavigate(link.href)}
                aria-current={isActive ? "location" : undefined}
              >
                <span className="nav-highlight">
                  {link.label}
                </span>
              </a>
            );
          })}
        </nav>

        <div className="nav-actions">
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            title="Change theme"
          >
            {theme === "light" ? "☾" : "☀"}
          </button>

          <a
            href="https://www.linkedin.com/in/syeda-emaan-zehra/"
            target="_blank"
            rel="noreferrer"
            className="nav-cta magnetic-button"
          >
            <span>DM ME "WEBSITE"</span>
            <DoodleArrow className="cta-arrow" />
          </a>
        </div>

        <button
          className={`mobile-menu-button ${menuOpen ? "menu-active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>

      </div>
    </header>
  );
}
