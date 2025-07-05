import React from "react";
import "./About.css";

const Project = ({link,image,title,description}) => {
  return (
    <div className="project-card">
      <a href={link}>
        <img src={image} alt="project-image" className="project-image" />
      </a>

      <div className="project-title overlay">
        <p>{title}</p>
      </div>

      <div className="project-description overlay bottom">
        <p>{description}</p>
      </div>
    </div>
  );
};

export default Project;
