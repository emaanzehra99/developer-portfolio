
import { useEffect, useState } from "react";
import "./BackToTop.css";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 450);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const goToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <button
      className={`back-to-top ${visible ? "is-visible" : ""}`}
      onClick={goToTop}
      aria-label="Back to top"
      type="button"
      tabIndex={visible ? 0 : -1}
    >
      <svg
        className="back-to-top-doodle"
        viewBox="0 0 90 100"
        fill="none"
        aria-hidden="true"
      >
        {/* The imperfect hand-drawn stem */}
        <path
          className="doodle-stem"
          d="M44 86 C43 70 47 55 45 39 C44 30 45 22 46 13"
        />

        {/* Hand-drawn arrowhead */}
        <path
          className="doodle-head"
          d="M29 30 C35 24 41 17 46 12 C51 18 57 24 63 30"
        />

        {/* Small pencil-like finishing stroke */}
        <path
          className="doodle-finish"
          d="M37 89 Q45 93 53 88"
        />
      </svg>

      <span className="back-to-top-label">back to top</span>
    </button>
  );
}
