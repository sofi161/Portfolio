import { skills } from "../data/content";
import Reveal from "./Reveal";
import { Sparkle } from "./Icons";

export default function Skills() {
  return (
    <section id="skills" className="skills section" data-theme="light" aria-labelledby="skills-title">
      <div className="shell">
        <div className="section-label">
          <span className="mono">03 / Skills</span>
          <span className="section-label__rule" />
          <span className="mono">Things I reach for</span>
        </div>

        <div className="skills__head">
          <Reveal as="h2" id="skills-title" className="section-title">
            The <em>toolkit.</em>
          </Reveal>
          <Reveal as="p" className="section-intro" delay={0.08}>
            No percentages, no progress bars — just the tools I actually use to get things made.
          </Reveal>
          <Sparkle className="skills__spark" size={46} />
        </div>

        <div className="skills__grid">
          {skills.map((group, index) => (
            <Reveal className="skill-group" key={group.label} delay={(index % 3) * 0.07}>
              <div className="skill-group__head">
                <span className="mono">{String(index + 1).padStart(2, "0")}</span>
                <h3>{group.label}</h3>
              </div>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
