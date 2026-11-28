import { achievements } from "../data/content";
import Reveal from "./Reveal";

export default function Achievements() {
  return (
    <section id="achievements" className="achievements section" aria-labelledby="achievements-title">
      <div className="shell">
        <Reveal as="h2" id="achievements-title" className="section-title">
          Achievements
        </Reveal>

        <ol className="achievements__list">
          {achievements.map((item, index) => (
            <Reveal as="li" className="achievement" key={item.title} delay={index * 0.05}>
              <div className="achievement__content">
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
