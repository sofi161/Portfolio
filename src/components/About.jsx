import React from "react";
import "./About.css";
import educationImg from "../images/education.png";
import interestsImg from "../images/interests.png";
import languageImg from "../images/language.png";

const About = ({ onClose }) => {
  return (
    <div className="popup-1 fade-in">
      <div className="header">
        <p className="title">about</p>
        <p className="close" onClick={onClose}>
          [X]
        </p>
      </div>
      <div className="content">
        <div className="info-grid fade-in">
          <div className="grid-text">
            <p>
              Hi! I'm <b>Sofi</b>, a passionate{" "}
              <b>Computer Science Engineering</b> student with a knack for{" "}
              <b>design</b> and a drive to build impactful digital experiences.
              Whether it's <b>frontend development</b> or <b>graphics</b>, I
              love blending creativity with functionality to bring ideas to
              life.
            </p>
          </div>
        </div>

        <div className="info-grid fade-in">
          <div className="grid-image">
            <img src={educationImg} alt="Education" />
          </div>
          <div className="grid-text">
            <p className="section-title"> Education:</p>
            <ul>
              <li>
                <b>
                  Bachelor of Technology (B.Tech) in Computer Science
                  Engineering
                </b>
                <br />
                Currently pursuing, 3rd Year.
              </li>
              <li>
                Actively involved in tech communities like{" "}
                <b>Google Developer Group (GDG)</b> as the Web Development and
                Management Lead.
              </li>
            </ul>
          </div>
        </div>

        <div className="info-grid fade-in">
          <div className="grid-image">
            <img src={interestsImg} alt="Interests" />
          </div>
          <div className="grid-text">
            <p className="section-title"> Interests</p>
            <ul>
              <li>Frontend Development</li>
              <li>UI/UX Design</li>
              <li>Exploring AI tools and automation</li>
              <li>Public speaking and community-building</li>
              <li>
                Creating personal mock projects to sharpen real-world skills
              </li>
            </ul>
          </div>
        </div>

        <div className="info-grid fade-in">
          <div className="grid-image">
            <img src={languageImg} alt="Languages" />
          </div>
          <div className="grid-text">
            <p className="section-title"> Language Proficiency</p>
            <ul>
              <li>Hindi – Native</li>
              <li>English – Fluent</li>
              <li>Creative Writing – Strong command in both Hindi & English</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
