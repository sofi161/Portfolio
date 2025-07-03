import React from "react";
import "./About.css";

const Skills = ({ onClose }) => {
  return (
    <div className="popup-2">
      <div className="header">
        <p className="title">skills</p>
        <p className="close" onClick={onClose}>
          [X]
        </p>
      </div>
      <div>
        <p>This is the skills section content!</p>
      </div>
    </div>
  );
};

export default Skills;
