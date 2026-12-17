
import "./About.css";

function About() {
  return (
    <section className="about-section notebook-section" id="about">
      <div className="about-page">

        {/* Page heading */}
        <div className="about-page-heading">
          <span className="about-page-label">
            <span className="about-label-star">✳</span>
            A LITTLE PERSONAL INTRODUCTION
          </span>

          <h2>
            THE PERSON
            <br />
            BEHIND THE <span>SCREEN.</span>
          </h2>

          <p className="about-heading-note">
            well, you've seen what I do.
            <br />
            here's who's doing it.
          </p>
        </div>

        {/* Introduction and pinned portrait */}
        <div className="about-intro-layout">

          <div className="about-intro-copy">
            <span className="about-handwritten about-hello">
              oh, hi there!
            </span>

            <h3>
              I'm Emaan<span className="about-period">.</span>
            </h3>

            <p className="about-role">
              WEB DEVELOPER <span>×</span> COPYWRITER
              <span className="about-role-divider"> · </span>
              CONTENT DESIGNER
            </p>

            <p>
              I'm interested in what happens when technology,
              creativity, and business come together. I build
              digital experiences and work with founders who
              want their businesses to grow beyond word of mouth
              and make a stronger impression online.
            </p>

            <p>
              I care about the details ~ the way a page feels,
              how a message reads, and whether someone knows
              exactly what to do next. Because a good digital
              experience should do more than just look the part.
            </p>

            <div className="about-small-note">
              <span className="about-note-star">✦</span>
              <span>
                currently turning ideas into things people
                can actually use.
              </span>
            </div>
          </div>

          {/* Pinned portrait */}
          <div className="about-photo-side">
            <div className="about-photo-doodle about-photo-star">
              ✳
            </div>

            <div className="about-photo-frame">
              <span className="about-photo-tape" />

              <div className="about-photo-image">
                <img
                  src="/images/emaan-about-potrait.png"
                  alt="Emaan wearing a burgundy hijab and a crisp burgundy suit"
                />
              </div>

              <div className="about-photo-caption">
                <span>that's me, by the way.</span>
                <span className="about-caption-heart">♡</span>
              </div>
            </div>

            <span className="about-handwritten about-photo-side-note">
              a face to the name ↖
            </span>

            <svg
              className="about-photo-sparkle"
              viewBox="0 0 70 70"
              fill="none"
              aria-hidden="true"
            >
              <path d="M35 4 C35 23 44 32 64 35 C44 38 35 47 35 66 C35 47 26 38 6 35 C26 32 35 23 35 4Z" />
            </svg>
          </div>
        </div>

        {/* Personality notes */}
        <div className="about-divider">
          <span />
          <span className="about-handwritten">a few things about me...</span>
          <span />
        </div>

        <div className="about-discovery-grid">

          <article className="about-entry about-entry-rose">
            <span className="about-entry-number">A LITTLE HUMOROUS SIDE</span>
            <span className="about-entry-doodle">✳</span>

            <h3>
              small wins?
              <br />
              BIG celebrations.
            </h3>

            <p>
              I get genuinely excited about little milestones.
              People who know me call me super kind — their words,
              not mine — and apparently, I'm also the person
              who will keep looking for a solution until one
              turns up.
            </p>

            <span className="about-handwritten about-entry-aside">
              even if I create another problem in the process.
            </span>
          </article>

          <article className="about-entry about-entry-paper">
            <span className="about-entry-number">THE DETAILS PERSON</span>
            <span className="about-entry-doodle">✧</span>

            <h3>
              I could talk
              <br />
              about websites for hours.
            </h3>

            <p>
              Not just how they're built. I love exploring how
              tiny details influence the whole experience —
              from a sentence that makes sense to a button
              that feels exactly where it belongs.
            </p>

            <span className="about-handwritten about-entry-aside">
              yes, I notice the little things.
            </span>
          </article>

          <article className="about-entry about-entry-green">
            <span className="about-entry-number">OFF THE SCREEN</span>
            <span className="about-entry-doodle">✎</span>

            <h3>
              reader.
              <br />
              occasionally.
            </h3>

            <p>
              I have two reading modes: not touching a book
              for months, or picking one up and finishing it
              before anyone has time to ask what I'm reading.
            </p>

            <span className="about-handwritten about-entry-aside">
              the book never sees it coming.
            </span>
          </article>
        </div>

        {/* Ambitions */}
        <div className="about-future">
          <div className="about-future-heading">
            <span className="about-entry-number">
              IN THE LONG RUN
            </span>

            <h3>
              there's a lot more
              <br />
              I want to do<span>.</span>
            </h3>
          </div>

          <div className="about-future-copy">
            <p>
              I'm building towards a future that reflects the
              effort I put into it. There are goals I want to
              pursue, a master's degree I hope to work towards,
              and a family I want to make proud.
            </p>

            <p>
              I have a lot to learn, a lot to create, and a long
              way to go. For now, I'm focused on growing,
              doing meaningful work, and making every page
              count.
            </p>

            <span className="about-handwritten about-future-signoff">
              one page at a time. ♡
            </span>
          </div>

          <span className="about-future-star" aria-hidden="true">
            ✳
          </span>
        </div>

        <div className="about-page-footer">
          <span>GO AHEAD...</span>
          <span className="about-handwritten">
            there's alot more to discover...
          </span>
          <span>— EMAAN</span>
        </div>

      </div>
    </section>
  );
}

export default About;
