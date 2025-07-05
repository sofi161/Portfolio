import { useState } from "react";
import "./App.css";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import profileImage from "./images/profile.png";

function App() {
  const [showPrev1, setShowPrev1] = useState(false);
  const [showPrev2, setShowPrev2] = useState(false);
  const [showPrev3, setShowPrev3] = useState(false);
  const [showPrev4, setShowPrev4] = useState(false);
  return (
    <div
      className="fade-in"
      style={{
        width: "auto",
        height: "90vh",
        // height: "auto",
        // border: "2px solid black",
        display: "flex",
        alignItems: "center",
        // justifyContent: "center",
        flexDirection: "column",
        gap: "2rem",
        backgroundCcolor: "#f0f8ffe6",
      }}
    >
      <section className="hero-section">
        <div className="rounded-block">
          <img
            src={profileImage}
            alt="Inside Sphere"
            className="sphere-image"
          />
        </div>
        <div
          className="text"
          style={{
            display: "flex",
            alignItems: "center",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <p
            style={{
              fontSize: "4rem",
              fontWeight: "bolder",
              color: "rgb(80, 105, 22)",
            }}
          >
            hi, i am sofi
          </p>
          <p style={{ fontSize: "2.5rem", fontWeight: "bold" }}>
            developer & graphic designer
          </p>
        </div>
      </section>
      <div className="main-nav">
        <div
          className="nav-list"
          id="about"
          onClick={() => {
            setShowPrev1(true);
          }}
        >
          about
        </div>
        <div
          className="nav-list"
          id="projects"
          onClick={() => setShowPrev2(true)}
        >
          projects
        </div>
        <div
          className="nav-list"
          id="skills"
          onClick={() => {
            setShowPrev3(true);
          }}
        >
          skills
        </div>
        <div
          className="nav-list"
          id="contact"
          onClick={() => {
            setShowPrev4(true);
          }}
        >
          contact
        </div>
      </div>
      {showPrev1 && <About onClose={() => setShowPrev1(false)} />}
      {showPrev2 && <Projects onClose={() => setShowPrev2(false)} />}
      {showPrev3 && <Skills onClose={() => setShowPrev3(false)} />}
      {showPrev4 && <Contact onClose={() => setShowPrev4(false)} />}
    </div>
  );
}

export default App;
