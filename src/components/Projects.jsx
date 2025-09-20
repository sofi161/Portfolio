import React from "react";
import "./About.css";
import "./Projects.css";
import Project from "./Project";
import ccimage from "../images/currencyConvImg.png";
// import ssimage from "../images/ssImg.png";
import moodl from "../images/moodl.jpg";
import sgimage from "../images/sakshamGlobImg.png";
import vpimage from "../images/velvetpour.png";
import poster1 from "../images/poster1.png";
import poster2 from "../images/poster2.png";
import poster3 from "../images/poster3.png";

const Projects = ({ onClose }) => {
  return (
    <div className="popup-2 fade-in">
      <div className="header">
        <p className="title">Projects</p>
        <p className="close" onClick={onClose}>
          [X]
        </p>
      </div>
      <div style={{ overflowY: "scroll", flex: "1" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginTop: "1.5rem",
            color: "white",
          }}
          className="section-title"
        >
          Web Development
        </div>
        <div className="projects-grid">
          <Project
            link="https://velvetpourcocktails.netlify.app/"
            image={vpimage}
            title="Velvet Pour"
            description="A sleek, modern website with smooth scroll-based animations and interactive elements built using React, TailwindCSS, and GSAP."
          />
          <Project
            link="https://moodl-tau.vercel.app/"
            image={moodl}
            title="Moodl"
            description="Create your mood record and see how you feel on every day of every year."
          />
          <Project
            link="https://saksham-global-consulting.web.app/"
            image={sgimage}
            title="Saksham Global"
            description="Website for one-stop Human Resource Services and Workforce Solutions "
          />

          <Project
            link="https://currency-converter-74.web.app/"
            image={ccimage}
            title="Currency Convertor"
            description="Real-time exchange rates using API integration."
          />
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            marginTop: "1.5rem",
            marginLeft: "auto",
            marginRight: "auto",
            color: "white",
          }}
          className="section-title"
        >
          Illustrations
        </div>
        <div className="illustration-box">
          <img className="illustrations hovering" src={poster1} alt="poster1" />
          <img className="illustrations hovering" src={poster2} alt="poster2" />
          <img className="illustrations hovering" src={poster3} alt="poster3" />
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            marginTop: "1.5rem",
            marginLeft: "auto",
            marginRight: "auto",
            color: "#f0f8ffe6",
          }}
          className="section-title"
        >
          + many more to come...
        </div>
      </div>
    </div>
  );
};

export default Projects;
