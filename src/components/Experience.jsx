import { experience, profile } from "../data/content";
import Reveal from "./Reveal";
import { ArrowUpRight, Sparkle } from "./Icons";

export default function Experience() {
  return (
    <section id="experience" className="experience section" aria-labelledby="experience-title">
      <div className="shell">
        <Reveal as="h2" id="experience-title" className="section-title">
          Experience
        </Reveal>

        <ol className="timeline">
          {experience.map((item, index) => (
            <Reveal as="li" className="timeline__item" key={item.company} delay={index * 0.06}>
              <div className="timeline__marker">{item.period}</div>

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
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <Sparkle className="timeline__spark" size={26} />
            </Reveal>
          ))}
        </ol>

        <Reveal className="experience__foot">
          <p>{profile.education}</p>
          <a className="text-link" href="#work">
            Selected work <ArrowUpRight size={16} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
