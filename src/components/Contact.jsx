import React from "react";
import "./About.css";
const Contact = ({ onClose }) => {
  return (
    <div className="popup-2">
      <div className="header">
        <p className="title">Contact</p>
        <p className="close" onClick={onClose}>
          [X]
        </p>
      </div>
      <div>
        <p>This is the contact section content!</p>
      </div>
    </div>
  );
};

export default Contact;
