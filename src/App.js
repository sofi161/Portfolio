import { useState } from "react";
import "./App.css";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";

function App() {
  const [showPrev1, setShowPrev1] = useState(false);
  const [showPrev2, setShowPrev2] = useState(false);
  const [showPrev3, setShowPrev3] = useState(false);
  const [showPrev4, setShowPrev4] = useState(false);
  return (
    <div
      style={{
        width: "auto",
        height: "90vh",
        // height: "auto",
        // border: "2px solid black",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap: "2rem",
      }}
    >
      <div className="main-img-tab">
        <img
          src="https://i.redd.it/f73xtj2z71m01.png"
          style={{
            // border: "2px solid blue",
            borderRadius: "20px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            height: "100%",
            objectFit: "cover",
            width: "100%",
          }}
          alt="myimg"
        />
      </div>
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
