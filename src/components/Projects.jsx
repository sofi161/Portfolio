import React from "react";
import "./About.css";
import "./Projects.css";
import Project from "./Project";
import ccimage from "../images/currencyConvImg.png";
import ssimage from "../images/ssImg.png";
import sgimage from "../images/sakshamGlobImg.png";
import waimage from "../images/weatherAppImg.png";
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
            link="https://subway-surfers-sofi.netlify.app/"
            image={ssimage}
            title="Subway Surfers"
            description="SS-themed website that replicates the game's aesthetic in a web envt."
          />
          <Project
            link="https://saksham-global-consulting.web.app/"
            image={sgimage}
            title="Saksham Global"
            description="Website for one-stop Human Resource Services and Workforce Solutions "
          />
          <Project
            link="https://weatherappsofi.netlify.app/"
            image={waimage}
            title="Weather Forecast App"
            description="Provides real-time forecasts using live API integration."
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
