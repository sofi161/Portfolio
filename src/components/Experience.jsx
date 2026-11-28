import { experience, profile } from "../data/content";
import Reveal from "./Reveal";
import { ArrowUpRight, Sparkle } from "./Icons";

export default function Experience() {
  return (
    <section id="experience" className="experience section" aria-labelledby="experience-title">
      <div className="shell">
        <div className="section-label">
          <span className="mono">01 / Experience</span>
          <span className="section-label__rule" />
          <span className="mono">The plot so far</span>
        </div>

        <div className="experience__head">
          <Reveal as="h2" id="experience-title" className="section-title">
            Where I&apos;ve <em>been.</em>
          </Reveal>
          <Reveal as="p" className="section-intro" delay={0.08}>
            A little bit of engineering, a little bit of design, and a lot of learning out loud.
          </Reveal>
        </div>

        <ol className="timeline">
          {experience.map((item, index) => (
            <Reveal as="li" className="timeline__item" key={item.company} delay={index * 0.06}>
              <div className="timeline__marker mono">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <span className="timeline__period">{item.period}</span>
              </div>

              <div className="timeline__body">
                <div className="timeline__heading">
                  <h3>{item.role}</h3>
                  <p className="timeline__company">
                    {item.company}
                    {item.location ? <span> · {item.location}</span> : null}
                  </p>
                </div>

                <div className="timeline__detail">
                  {item.points.map((point) => (
                    <p key={point}>{point}</p>
                  ))}
                  <ul className="timeline__tags">
                    {item.tags.map((tag) => (
                      <li key={tag} className="mono">{tag}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <Sparkle className="timeline__spark" size={26} />
            </Reveal>
          ))}
        </ol>

        <Reveal className="experience__foot">
          <p>
            Currently studying at DCRUST and building on the side.
            <span className="mono"> {profile.education}</span>
          </p>
          <a className="text-link" href="#work">
            See what came out of it <ArrowUpRight size={16} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
