import { profile } from "../data/content";
import Magnetic from "./Magnetic";
import Reveal from "./Reveal";
import { ArrowUpRight, Download } from "./Icons";

export default function Contact({ onResume }) {
  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(profile.emailSubject)}`;

  return (
    <footer id="contact" className="contact section" data-theme="dark" aria-labelledby="contact-title">
      <div className="shell">
        <Reveal as="h2" id="contact-title" className="contact__title">
          Contact
        </Reveal>

        <Reveal className="contact__email-row" delay={0.08}>
          <Magnetic className="contact__email" href={mailto} strength={0.08}>
            {profile.email} <ArrowUpRight size={30} />
          </Magnetic>
        </Reveal>

        <Reveal className="contact__links" delay={0.12}>
          <a href={profile.github} target="_blank" rel="noreferrer">
            GitHub <ArrowUpRight size={16} />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn <ArrowUpRight size={16} />
          </a>
          <button type="button" onClick={onResume}>
            <Download size={15} /> Resume <ArrowUpRight size={16} />
          </button>
        </Reveal>

        <div className="footer__bar">
          <span>© {new Date().getFullYear()} {profile.name} · {profile.location}</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
