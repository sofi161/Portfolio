import { skills } from "../data/content";
import Reveal from "./Reveal";
import { Sparkle } from "./Icons";

export default function Skills() {
  return (
    <section id="skills" className="skills section" data-theme="light" aria-labelledby="skills-title">
      <div className="shell">
        <div className="skills__head">
          <Reveal as="h2" id="skills-title" className="section-title">
            Tools / Tech
          </Reveal>
          <Sparkle className="skills__spark" size={38} />
        </div>

        <div className="skills__rows">
          {skills.map((group, index) => (
            <Reveal className="skill-group" key={group.label} delay={index * 0.04}>
              <h3 className="skill-group__label">{group.label}</h3>
              <ul className="skill-group__items">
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
