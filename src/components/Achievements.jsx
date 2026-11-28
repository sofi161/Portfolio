import { achievements, profile } from "../data/content";
import Reveal from "./Reveal";
import { ArrowUpRight } from "./Icons";

export default function Achievements() {
  return (
    <section id="achievements" className="achievements section" aria-labelledby="achievements-title">
      <div className="ribbon" aria-hidden="true">
        <div className="ribbon__track">
          {Array.from({ length: 2 }).map((_, copy) => (
            <span key={copy}>
              hackathons ✳ community ✳ design ✳ code ✳ late-night ideas ✳ hackathons ✳ community ✳ design ✳ code ✳ late-night ideas ✳&nbsp;
            </span>
          ))}
        </div>
      </div>

      <div className="shell">
        <div className="section-label">
          <span className="mono">04 / Achievements</span>
          <span className="section-label__rule" />
          <span className="mono">Receipts &amp; little wins</span>
        </div>

        <div className="achievements__head">
          <Reveal as="h2" id="achievements-title" className="section-title">
            Things I&apos;m <em>proud of.</em>
          </Reveal>
          <Reveal as="p" className="section-intro" delay={0.08}>
            Building things is fun. Getting recognised for them is a pretty nice bonus.
          </Reveal>
        </div>

        <ol className="achievements__list">
          {achievements.map((item, index) => (
            <Reveal as="li" className="achievement" key={item.number} delay={index * 0.05}>
              <span className="achievement__number" aria-hidden="true">{item.number}</span>
              <div className="achievement__content">
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </div>
              <span className="achievement__note mono">{item.note}</span>
            </Reveal>
          ))}
        </ol>

        <Reveal className="achievements__foot">
          <p>More about the journey, occasionally, over on LinkedIn.</p>
          <a className="text-link" href={profile.linkedin} target="_blank" rel="noreferrer">
            Say hello there <ArrowUpRight size={16} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
