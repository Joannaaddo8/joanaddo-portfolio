import { Link } from "react-router-dom";
import { links } from "../data/links";

const words = [
  ["I"], ["train"], ["AI"], ["models,"], ["build"], ["the"], ["APIs"], ["behind"], ["them,"], ["and"],
  ["test", true], ["everything", true], ["so"], ["it"], ["works"], ["in"], ["the"], ["real"], ["world."],
];
const headline = words.map(([w]) => w).join(" ");
const caretOff = 0.3 + words.length * 0.16 + 0.6;

export default function Home() {
  return (
    <section className="home">
      <div className="home-photo">
        <div className="photo-frame">
          <div className="glow" aria-hidden="true" />
          <div className="ring" aria-hidden="true" />
          <div className="inner"><img src="/images/joanna.webp" alt="Joanna Addo" width="800" height="940" /></div>
        </div>
        <h1 className="home-name">Joanna Addo</h1>
        <div className="rule" aria-hidden="true" />
        <p className="tagline">TRAIN IT. BUILD IT. TEST IT.</p>
      </div>
      <div className="home-text">
        <p className="eyebrow">AI &amp; BACKEND DEVELOPER · TORONTO</p>
        <p className="headline" aria-label={headline}>
          {words.map(([w, em], i) => (
            <span key={i}>
              <span className={em ? "tw em" : "tw"} style={{ animationDelay: `${(0.3 + i * 0.16).toFixed(2)}s` }} aria-hidden="true">{w}</span>{i < words.length - 1 ? " " : ""}
            </span>
          ))}
          <span className="caret" aria-hidden="true" style={{ animationDelay: `0s, ${caretOff.toFixed(2)}s` }} />
        </p>
        <p className="summary">
          Full stack developer who took a client platform from requirements to production: React + TypeScript,
          Python/FastAPI, PostgreSQL, Docker on AWS and GitHub Actions CI/CD. Final-semester student in Software
          Engineering Technology – Artificial Intelligence at Centennial College (GPA 4.15/4.5).
        </p>
        <div className="buttons">
          <Link to="/projects" className="pill solid">Explore my projects →</Link>
          <a href={links.resume} download="Joanna_Addo_Resume.pdf" className="pill solid">Download CV ↓</a>
          <Link to="/about" className="pill">About me</Link>
          <a href={links.github} className="pill" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={links.linkedin} className="pill" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
        <div className="swatches" aria-hidden="true">
          {["#D3C8F0", "#B9A8E4", "#6A55A8", "#4A3492", "#FF9EBB", "#1C1535"].map((c) => <span key={c} style={{ background: c }} />)}
        </div>
        <p className="small-note">ISTQB® Certified Tester · Open to roles across Canada or remote</p>
      </div>
    </section>
  );
}
