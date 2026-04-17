import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const skills = [
  {
    skill: "HTML+CSS",
    level: "advanced",
    color: "#2662EA",
  },
  {
    skill: "JavaScript",
    level: "advanced",
    color: "#EFD81D",
  },
  {
    skill: "Web Design",
    level: "advanced",
    color: "#C3DCAF",
  },
  {
    skill: "Git and GitHub",
    level: "intermediate",
    color: "#E84F33",
  },
  {
    skill: "React",
    level: "advanced",
    color: "#60DAFB",
  },
  {
    skill: "Svelte",
    level: "beginner",
    color: "#FF3B00",
  },
];

function App() {
  return (
    <>
      <div className="card">
        <Avatar />
        <div className="data">
          <Intro />
          {/* Should contain one Skill component
        for each web dev skill that you have,
        customized with props */}
          <SkillList />
        </div>
      </div>
    </>
  );
}

function Avatar() {
  return (
    <>
      <img
        src="./public/avatar/avt.jpg"
        alt="avatar"
        style={{ width: "450px" }}
      />
    </>
  );
}

function Intro() {
  return (
    <div>
      <h2>Thomas D</h2>
      <p>
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Blanditiis
        placeat tenetur aspernatur quas tempore magni asperiores velit
        voluptates molestias maxime, at pariatur perspiciatis. Ab quasi harum
        iure modi iste aut.
      </p>
    </div>
  );
}

function SkillList() {
  return (
    <div className="skill-list">
      {skills.map((skill) => (
        <Skill skillObj={skill} />
      ))}
    </div>
  );
}

function Skill({ skillObj }) {
  return (
    <>
      <div className="skill" style={{ backgroundColor: skillObj.color }}>
        <span>{skillObj.skill}</span>
        <span>
          {skillObj.level === "beginer" && "👶"}
          {skillObj.level === "intermediate" && "👍"}
          {skillObj.level === "advanced" && "💪"}
        </span>
      </div>
    </>
  );
}

const rootElement = document.getElementById("root");
const root = createRoot(rootElement);

root.render(
  <StrictMode>
    <App />
  </StrictMode>,
);
