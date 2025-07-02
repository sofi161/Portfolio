import React from "react";
import "./About.css";
const Projects = ({ onClose }) => {
  return (
    <div className="popup-2">
      <div className="header">
        <p className="title">Projects</p>
        <p className="close" onClick={onClose}>
          [X]
        </p>
      </div>
      <div>
        <p>This is the Projects section content!</p>
      </div>
    </div>
  );
};

export default Projects;
