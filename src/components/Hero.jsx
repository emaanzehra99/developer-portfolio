
import { useEffect, useState } from "react";
import "./Hero.css";

export default function Hero() {
  const [scrollAmount, setScrollAmount] = useState(0);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrollAmount(Math.min(window.scrollY / 650, 1));
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="hero-section" id="home">
      <div
        className="hero-inner"
        style={{
          opacity: 1 - scrollAmount * 0.48,
          transform: `translateY(${-scrollAmount * 55}px) scale(${1 - scrollAmount * 0.025})`,
        }}
      >
        <div className="hero-top-note">
          <span className="hero-star" aria-hidden="true">✦</span>
          WHAT I DO
        </div>

        <div className="hero-composition">
          <div className="hero-copy">
            <p className="hero-intro">hello, I'm Emaan.</p>

            <h1 className="hero-heading">
              I turn
              <span className="marker-word"> IDEAS </span>
              into
              <br />
              digital
              <span className="marker-word burgundy-word">
                {" "}EXPERIENCES.
              </span>
            </h1>

            <p className="hero-description">
              I build thoughtful websites, write words that connect,
              and bring a little more life to the digital world.
            </p>

            <div className="hero-specialties">
              <span>WEB DEVELOPMENT</span>
              <span className="specialty-divider">·</span>
              <span>COPYWRITING</span>
              <span className="specialty-divider">·</span>
              <span>AI SOLUTIONS</span>
            </div>
          </div>


          <aside className="sticky-note" aria-label="A note about my creative approach">
            <span className="sticky-tape" />
            <span className="sticky-note-date">A NOTE FOR YOU.</span>

            <div className="sticky-note-points">
              <div className="sticky-note-point">
                <span className="sticky-note-number">01.</span>
                <p>
                  Make your message impossible to <span>misunderstand.</span>
                </p>
              </div>

              <div className="sticky-note-point">
                <span className="sticky-note-number">02.</span>
                <p>
                  Make every click lead somewhere <span>meaningful.</span>
                </p>
              </div>

              <div className="sticky-note-point">
                <span className="sticky-note-number">03.</span>
                <p>
                  Make the next step <span>easy to take.</span>
                </p>
              </div>
            </div>

            <span className="sticky-note-signature">— Emaan</span>
          </aside>

        </div>

        <div className="hero-bottom">
          <span className="hero-bottom-note">MADE WITH INTENTION. ALWAYS.</span>
          <span className="hero-scroll-note">SCROLL A LITTLE ↓</span>
        </div>
      </div>
    </section>
  );
}
