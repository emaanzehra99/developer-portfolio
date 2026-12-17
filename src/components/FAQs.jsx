
import React, { useState } from "react";
import "./FAQs.css";

const faqItems = [
  {
    number: "01",
    question: "I have an idea, but where do we even begin?",
    answer:
      "That's completely fine. You don't need to arrive with a perfectly mapped-out plan. We'll start by understanding what you're trying to build, who it's for, and what you want it to achieve. From there, we'll figure out the direction, priorities, and next steps together. One step at a time."
  },
  {
    number: "02",
    question: "Can you redesign a website I already have?",
    answer:
      "Absolutely. Sometimes a website doesn't need to be thrown away; it needs a fresh perspective. I can review what's already there, identify what's working and what isn't, and help reshape the design, structure, messaging, and overall experience to better represent your business."
  },
  {
    number: "03",
    question: "Can you handle both the website AND its copy?",
    answer:
      "Yes! And this is one of my favourite combinations. Your website's design and its words shouldn't feel like two completely different conversations. I work on website copy, landing pages, sales copy, headlines, brand messaging, and more — so the words and the experience can work together."
  },
  {
    number: "04",
    question: "What if I don't have all my content ready?",
    answer:
      "You don't need every single detail figured out before reaching out. We can begin with what you have: your idea, your services, your rough notes, or even a collection of thoughts. I'll help identify what's missing and work with you to shape the content as the project develops."
  },
  {
    number: "05",
    question: "How do revisions and feedback work?",
    answer:
      "Your input is part of the process, not an inconvenience. We'll have opportunities to review the work, discuss what feels right, and make revisions within the agreed project scope. I value clear communication, so if something doesn't feel quite right, I'd rather hear about it than have you settle for it."
  },
  {
    number: "06",
    question: "Will my website work properly on mobile?",
    answer:
      "It should — and I treat that as a necessity, not an optional extra. I build with different screen sizes in mind, paying attention to layouts, spacing, typography, navigation, and interactions so the experience feels considered on phones, tablets, and desktops."
  },
  {
    number: "07",
    question: "Can you integrate AI into my website?",
    answer:
      "efinitely. AI can do more than sit behind a chatbot. Depending on what your business needs, I can help integrate AI-powered features, connect APIs such as OpenAI, Gemini, or Claude, and develop smarter website experiences. The goal is to make AI useful to your users, not just add it because it's trending."
  },
  {
    number: "08",
    question: "Do you work with clients outside Pakistan?",
    answer:
      "Of course! I'm open to working remotely with founders, startups, and businesses across different parts of the world. As long as we can communicate clearly, coordinate expectations, and keep the project moving, location doesn't have to get in the way."
  },
  {
    number: "09",
    question: "How much does a project usually cost?",
    answer:
      "There's no one-size-fits-all price. A simple landing page and a larger website with custom functionality are very different projects. Pricing depends on the scope, complexity, features, and deliverables. Once I understand what you're looking for, I can discuss a suitable project estimate with you."
  },
  {
    number: "10",
    question: "What happens after the website is delivered?",
    answer:
      "Delivery isn't the moment you should be left wondering what to do next. I'll make sure the agreed deliverables are handed over clearly, along with any relevant files or instructions. If you need further updates, improvements, or additional features later, we can discuss those as a separate scope of work."
  }
];

export default function FAQs() {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleQuestion = (index) => {
    setActiveIndex((current) => current === index ? null : index);
  };

  return (
    <section className="faqs-section" id="faqs">
      <div className="faqs-inner">

        {/* INTRODUCTION */}

        <header className="faqs-heading">
          <div className="faqs-heading-meta">
            <span>THE QUESTIONS PAGE</span>
            <span>NO. 06 / EMAAN'S NOTEBOOK</span>
          </div>

          <span className="faqs-eyebrow">
            <span>✳</span>
            BEFORE WE GET INTO THE GOOD STUFF
          </span>

          <h2>
            SO, YOU'RE
            <br />
            <span>WONDERING?</span>
          </h2>

          <div className="faqs-intro-bottom">
            <p>
              good questions deserve proper answers.
              <br />
              here's a little head start.
            </p>

            <span className="faqs-heading-arrow" aria-hidden="true">
              ↘
            </span>
          </div>
        </header>

        {/* EDITORIAL Q&A SPREAD */}

        <div className="faqs-spread">

          <aside className="faqs-sidebar">
            <span className="faqs-sidebar-index">A QUICK GUIDE</span>

            <p className="faqs-sidebar-note">
              the things you might be thinking,
              but haven't asked me yet.
            </p>

            <div className="faqs-sidebar-doodle" aria-hidden="true">
              <svg viewBox="0 0 150 115" fill="none">
                <path
                  d="M8 95 C35 80 44 28 111 32 C123 32 130 35 139 39"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeDasharray="4 5"
                />
                <path
                  d="M123 22 L140 39 L119 48"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <span className="faqs-sidebar-footnote">
              TAKE YOUR TIME. READ A LITTLE.
            </span>
          </aside>

          <div className="faqs-list">

            <div className="faqs-list-topline">
              <span>LET'S CLEAR A FEW THINGS UP.</span>
              <span>{String(faqItems.length).padStart(2, "0")} QUESTIONS</span>
            </div>

            {faqItems.map((item, index) => {
              const isOpen = activeIndex === index;

              return (
                <article
                  className={`faq-item ${isOpen ? "is-open" : ""}`}
                  key={item.number}
                >
                  <button
                    className="faq-question"
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleQuestion(index)}
                  >
                    <span className="faq-question-number">
                      {item.number}
                    </span>

                    <span className="faq-question-text">
                      {item.question}
                    </span>

                    <span className="faq-toggle" aria-hidden="true">
                      {isOpen ? "−" : "+"}
                    </span>

                    <span className="faq-question-circle" aria-hidden="true" />
                  </button>

                  <div
                    className="faq-answer-wrap"
                    aria-hidden={!isOpen}
                    inert={!isOpen}
                  >
                    <div className="faq-answer">
                      <span className="faq-answer-label">
                        <span>↳</span> A LITTLE CLARITY
                      </span>

                      <p>{item.answer}</p>

                      <span className="faq-answer-signature">
                        — EMAAN
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}

            <div className="faqs-list-bottom">
              <span>THAT'S THE SHORT VERSION.</span>
              <span>THERE'S ALWAYS MORE TO ASK. ✳</span>
            </div>
          </div>
        </div>

        {/* FINAL CONTACT NOTE */}

        <div className="faqs-contact">
          <div className="faqs-contact-copy">
            <span className="faqs-contact-eyebrow">
              P.S. ONE MORE THING...
            </span>

            <h3>
              Didn't find
              <br />
              your question?
            </h3>

            <p>
              that's alright. tell me what's on your mind.
              we can figure it out together.
            </p>
          </div>

          <a
            href="https://www.linkedin.com/in/syeda-emaan-zehra/"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-cta faqs-contact-link"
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

          <span className="faqs-contact-doodle" aria-hidden="true">
            ✳
          </span>
        </div>

        <footer className="faqs-footer">
          <span>END OF THE QUESTIONS PAGE.</span>
          <span>YOUR NEXT CHAPTER STARTS WITH A CONVERSATION. ↗</span>
        </footer>

      </div>
    </section>
  );
}
