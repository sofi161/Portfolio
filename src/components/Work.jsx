import { projects, otherWork, profile } from "../data/content";
import ProjectVisual from "./ProjectVisual";
import Reveal from "./Reveal";
import { ArrowUpRight, Sparkle } from "./Icons";

export default function Work({ onOpen }) {
  return (
    <section id="work" className="work section" data-theme="dark" aria-labelledby="work-title">
      <div className="shell">
        <Reveal as="h2" id="work-title" className="section-title section-title--light">
          Selected Work
        </Reveal>

        <div className="spreads">
          {projects.map((project, index) => (
            <Reveal
              as="article"
              className={`spread${index % 2 ? " spread--flip" : ""}`}
              key={project.slug}
              delay={0.04}
            >
              <div className="spread__info">
                <h3 className="spread__title">{project.title}</h3>
                <p className="spread__summary">{project.summary}</p>

                <p className="spread__stack">{project.stack.join(" · ")}</p>

                <div className="spread__actions">
                  <button className="button button--light" type="button" onClick={() => onOpen(project.slug)}>
                    View case study <ArrowUpRight size={17} />
                  </button>
                  {project.links.map((link) => (
                    <a className="text-link text-link--light" key={link.href} href={link.href} target="_blank" rel="noreferrer">
                      {link.label} <ArrowUpRight size={16} />
                    </a>
                  ))}
                </div>
              </div>

              <div className="spread__media">
                <ProjectVisual project={project} />
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="also-built">
          <div className="also-built__head">
            <h3>Also built<span className="also-built__spark"><Sparkle size={28} /></span></h3>
          </div>
          <ul className="also-built__list">
            {otherWork.map((item) => (
              <li key={item.title}>
                <a href={item.href} target="_blank" rel="noreferrer">
                  <span className="also-built__title">{item.title}</span>
                  <span className="also-built__desc">{item.description}</span>
                </a>
                <div className="also-built__links">
                  <a href={item.href} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} /></a>
                  {item.demo ? (
                    <a href={item.demo} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={14} /></a>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
          <a className="text-link text-link--light" href={profile.github} target="_blank" rel="noreferrer">
            More on GitHub <ArrowUpRight size={16} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
