import React from "react";
import "./About.css";
const About = ({ onClose }) => {
  return (
    <div className="popup-1">
      <div className="header">
        <p className="title">about</p>
        <p className="close" onClick={onClose}>
          [X]
        </p>
      </div>
      <div>
        <p>This is the About section content!</p>
      </div>
    </div>
  );
};

export default About;
