import React from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { IoMdDocument } from "react-icons/io";
// import contactImg from "../images/contact.png";
import resume from "./resumeSofi.pdf";
import "./Contact.css";
import "./About.css";
import Steps from "./Steps";
const Contact = ({ onClose }) => {
  const steps = [
    {
      number: "01",
      title: "Let's Get In Touch",
      desc: "Start by reaching out through our contact page. Reach out on Linkedin or Email.",
      stepTag: "step1",
    },
    {
      number: "02",
      title: "Grab Your Designs",
      desc: "Tell me your unique vision, and I’ll create stunning, functional designs that perfectly align with your goals.",
      stepTag: "step2",
    },
    {
      number: "03",
      title: "Revise & Approve",
      desc: "Review the initial concepts and provide your feedback. I’ll revise until everything feels just right.",
      stepTag: "step3",
    },
    {
      number: "04",
      title: "Launch & Celebrate",
      desc: "Once approved, I’ll deliver the final assets and help you launch with confidence.",
      stepTag: "step4",
    },
  ];
  return (
    <div className="popup-1 fade-in">
      <div className="header">
        <p className="title">Contact</p>
        <p className="close" onClick={onClose}>
          [X]
        </p>
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          flexDirection: "column",
          marginTop: "2rem",
          flex: "1",
          overflowY: "auto",
          gap: "2rem",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            flexDirection: "row",
            gap: "2rem",
            justifyContent: "space-around",
          }}
        >
          <a
            href="https://www.linkedin.com/in/sofi-pal-b8768b293/"
            title="linkdein"
            style={{ textDecoration: "none", display: "inline-block" }}
            className="hovering"
          >
            <FaLinkedin size={50} color="white" />
          </a>
          <a
            href="mailto:sofipal72@gmail.com"
            title="gmail"
            style={{ textDecoration: "none", display: "inline-block" }}
            className="hovering"
          >
            <MdEmail size={56} color="white" />
          </a>
          <a
            href="https://github.com/sofi161"
            title="github"
            style={{ textDecoration: "none", display: "inline-block" }}
            className="hovering"
          >
            <FaGithub size={50} color="white" />
          </a>
          <a
            href={resume}
            style={{ textDecoration: "none", display: "inline-block" }}
            className="hovering"
            title="download resume"
          >
            <IoMdDocument size={50} color="white" />
          </a>
        </div>

        <div className="steps-container">
          {steps.map((step, idx) => (
            <Steps key={idx} {...step} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Contact;
