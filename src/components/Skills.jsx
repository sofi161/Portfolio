import React from "react";
import "./About.css";
import skills from "./skillsdata.json";
import "./Skills.css";

const Skills = ({ onClose }) => {
  return (
    <div className="popup-2 fade-in">
      <div className="header">
        <p className="title">skills</p>
        <p className="close" onClick={onClose}>
          [X]
        </p>
      </div>

      {/* Make this part scrollable */}
      <div className="skills-content-scrollable">
        <p className="skills-heading">Pixel By Pixel, Skill by Skill</p>
        <div className="skills-wrapper">
          {skills.map((skill, i) => (
            <div
              key={i}
              className="skill-box"
              style={{
                height: skill.height,
                width: skill.width,
                left: skill.left,
                bottom: skill.bottom,
              }}
            >
              {skill.skillName}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Skills;
