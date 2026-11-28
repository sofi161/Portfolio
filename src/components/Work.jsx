import { projects, otherWork, profile } from "../data/content";
import ProjectVisual from "./ProjectVisual";
import Reveal from "./Reveal";
import { ArrowUpRight, Sparkle } from "./Icons";

export default function Work({ onOpen }) {
  return (
    <section id="work" className="work section" data-theme="dark" aria-labelledby="work-title">
      <div className="shell">
        <div className="section-label section-label--dark">
          <span className="mono">02 / Selected work</span>
          <span className="section-label__rule" />
          <span className="mono">Real products, real people</span>
        </div>

        <div className="work__head">
          <Reveal as="h2" id="work-title" className="section-title section-title--light">
            Selected <em>work.</em>
          </Reveal>
          <Reveal as="p" className="section-intro section-intro--light" delay={0.08}>
            Things I designed, built, and shipped — from editorial platforms to AI pipelines.
          </Reveal>
        </div>

        <div className="spreads">
          {projects.map((project, index) => (
            <Reveal
              as="article"
              className={`spread${index % 2 ? " spread--flip" : ""}`}
              key={project.slug}
              delay={0.04}
            >
              <div className="spread__info">
                <div className="spread__meta mono">
                  <span>Project {project.number} / 04</span>
                  <span>{project.type}</span>
                </div>

                <h3 className="spread__title">{project.title}</h3>
                <p className="spread__summary">{project.summary}</p>

                <div className="spread__stack">
                  <span className="mono">Built with</span>
                  <p>{project.stack.join(" · ")}</p>
                </div>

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
                <div className="spread__peek">
                  <p>{project.contribution}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="also-built">
          <div className="also-built__head">
            <h3>Also built<span className="also-built__spark"><Sparkle size={28} /></span></h3>
            <p className="mono">Smaller things, still out in the wild</p>
          </div>
          <ul className="also-built__list">
            {otherWork.map((item) => (
              <li key={item.title}>
                <a href={item.href} target="_blank" rel="noreferrer">
                  <span className="also-built__title">{item.title}</span>
                  <span className="also-built__desc">{item.description}</span>
                </a>
                <div className="also-built__links mono">
                  <a href={item.href} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={13} /></a>
                  {item.demo ? (
                    <a href={item.demo} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={13} /></a>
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
