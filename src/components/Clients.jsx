
import React from "react";
import "./Clients.css";

const testimonials = [
  {
    id: "01",
    name: "Qaseem",
    quote: (
      <>
        Emaan did her work beautifully, every time I asked her for a
        revision, she was <span className="quote-highlight">super-fast and kind.</span>
      </>
    ),
    className: "testimonial-qaseem",
    doodle: "✳",
    label: "KIND WORDS"
  },
  {
    id: "02",
    name: "Tomas",
    quote: (
      <>
        Emaan's <span className="quote-highlight">sense of design</span> is
        amazing, a huge shout-out to her skills!
      </>
    ),
    className: "testimonial-tomas",
    doodle: "✧",
    label: "DESIGN APPRECIATION"
  },
  {
    id: "03",
    name: "Miracle",
    quote: (
      <>
        You made my website actually <span className="quote-highlight">look like me</span>,
        what a lovely work girl!
      </>
    ),
    className: "testimonial-miracle",
    doodle: "♡",
    label: "MADE IT PERSONAL"
  },
  {
    id: "04",
    name: "Hira",
    quote: (
      <>
        I absolutely LOVE the concept!
        <span className="testimonial-fire"> IT'S ON FIRE!</span>
      </>
    ),
    className: "testimonial-hira",
    doodle: "✹",
    label: "THE ENTHUSIASTIC ONE"
  },
  {
    id: "05",
    name: "Richard Vega",
    quote: (
      <>
        I think this is one of the projects that combine both
        <span className="quote-highlight"> copywriting and website design </span>
        seamlessly.
      </>
    ),
    className: "testimonial-richard",
    doodle: "↗",
    label: "WORDS MEET DESIGN"
  }
];

function TestimonialCard({ testimonial, index }) {
  return (
    <article
      className={`testimonial-card ${testimonial.className}`}
      style={{ "--testimonial-index": index }}
      tabIndex={0}
    >
      <div className="testimonial-paper">
        <div className="testimonial-top">
          <span className="testimonial-number">
            {testimonial.id} / {testimonial.label}
          </span>

          <span className="testimonial-doodle" aria-hidden="true">
            {testimonial.doodle}
          </span>
        </div>

        <blockquote className="testimonial-quote">
          “{testimonial.quote}”
        </blockquote>

        <div className="testimonial-bottom">
          <span className="testimonial-author-line" />

          <span className="testimonial-author">
            {testimonial.name}
          </span>
        </div>

        <span className="testimonial-corner" aria-hidden="true" />
      </div>
    </article>
  );
}

export default function Clients() {
  return (
    <section className="clients-section" id="clients">
      <div className="clients-inner">

        <header className="clients-heading">
          <span className="clients-eyebrow">
            <span aria-hidden="true">✳</span>
            WORDS FROM THE PEOPLE I'VE WORKED WITH
          </span>

          <h2>
            THEY ALL
            <br />
            <span>SAID IT.</span>
          </h2>

          <p>
            I could tell you what it's like working with me.
            <br className="clients-desktop-break" />
            But I'll let them do the talking.
          </p>

          <span className="clients-heading-doodle" aria-hidden="true">
            ↘
          </span>
        </header>

        <div className="testimonials-wall">

          <span className="testimonial-wall-doodle wall-doodle-a" aria-hidden="true">
            ✧
          </span>

          <span className="testimonial-wall-doodle wall-doodle-b" aria-hidden="true">
            ✳
          </span>

          <span className="testimonial-wall-doodle wall-doodle-c" aria-hidden="true">
            ↗
          </span>

          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard
                key={testimonial.id}
                testimonial={testimonial}
                index={index}
              />
            ))}
          </div>

          <div className="testimonials-wall-caption">
            <span>A FEW WORDS I'M KEEPING.</span>
            <span>AND A LOT OF GRATITUDE. ♡</span>
          </div>
        </div>

        <footer className="clients-footer">
          <span>GOOD WORK IS A TEAM EFFORT.</span>
          <span>ALWAYS ROOM FOR ANOTHER STORY. ✳</span>
        </footer>

      </div>
    </section>
  );
}
