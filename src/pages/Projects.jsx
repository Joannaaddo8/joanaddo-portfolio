import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

function DemoModal({ onClose }) {
  const closeRef = useRef(null);
  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);
  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label="Site and workforce management platform demo" onClick={onClose}>
      <div className="modal-inner" onClick={(e) => e.stopPropagation()}>
        <div className="modal-bar">
          <span>Site and workforce management platform: demo</span>
          <button ref={closeRef} type="button" className="modal-close" onClick={onClose} aria-label="Close video">×</button>
        </div>
        <video src="/media/teamwork-global-demo.mp4" controls autoPlay playsInline preload="metadata" />
      </div>
    </div>
  );
}

export default function Projects() {
  const [showDemo, setShowDemo] = useState(false);
  return (
    <section className="projects">
      <Link to="/" className="back">← Back to home</Link>
      <h2 className="page-title">My <em>projects</em></h2>
      <p className="lead">Each project has its own brand. Watch the demo to see it working.</p>

      <article className="project srs">
        <div className="project-media stack">
          <img src="/images/srs-home.jpg" alt="Smart Recycling Sorter home screen: Know before you throw" loading="lazy" width="1400" height="875" />
          <img src="/images/srs-prediction.jpg" alt="Smart Recycling Sorter classifying a photo as plastic" loading="lazy" width="900" height="419" />
        </div>
        <div className="project-text">
          <p className="meta">AI · School project · Team lead of 6 · Centennial College, Fall 2026</p>
          <h3>Smart Recycling Sorter</h3>
          <p>Snap a photo of household waste and the app names the material and tells you which Toronto bin it goes in. I led the team and built the image model. Teammates built the backend, frontend and Gemini features.</p>
          <div className="stats">
            <div><div className="stat">83.4%</div><div className="stat-label">test accuracy on 379 unseen photos</div></div>
            <div><div className="stat">47</div><div className="stat-label">automated checks on every pull request</div></div>
          </div>
          <p className="tech">TensorFlow/Keras · MobileNetV2 · FastAPI · React · LangGraph · GitHub Actions</p>
        </div>
      </article>

      <article className="project tga">
        <div className="project-text">
          <p className="meta">Full stack · Client work · Teamwork Global Associates, 2026</p>
          <h3>Site and workforce management platform</h3>
          <p>From requirements to production: I gathered the requirements, then designed, built and deployed the web app, the API and the database. Site staff check in with GPS and a selfie; managers see dashboards and a live site map.</p>
          <p className="tech">React + TypeScript · Python/FastAPI · PostgreSQL · Docker on AWS · GitHub Actions</p>
          <p className="note">Screens use sample data.</p>
          <div><button type="button" className="demo-btn" onClick={() => setShowDemo(true)}>▶&nbsp; Watch the demo video with sound (5:33)</button></div>
        </div>
        <img className="project-media" src="/images/tga-platform-screens.jpg" alt="Platform screens: admin dashboard, site map, notice board, manager dashboard, site staff and sign in" loading="lazy" width="1400" height="715" />
      </article>

      <article className="project glow">
        <img className="project-media" src="/images/glowpost.jpg" alt="Glowpost sign-in screens on laptop and phone" loading="lazy" width="900" height="470" />
        <div className="project-text">
          <p className="meta">AI · Personal project · In progress</p>
          <h3>Glowpost</h3>
          <p>An AI assistant for content creators, on iPhone and the web. I wrote the requirements and 181 test cases first, then designed a FastAPI backend with CrewAI agents and a RAG memory in Supabase.</p>
          <p>So far: the Growth Strategist agent is working, and the Caption Writer is being built.</p>
          <p className="tech">React Native · React + TypeScript · FastAPI · Supabase + pgvector · CrewAI</p>
        </div>
        <figure className="diagram">
          <a href="/images/glowpost-ai-agents.webp" target="_blank" rel="noopener noreferrer" aria-label="Open the Glowpost AI agents diagram full size">
            <img src="/images/glowpost-ai-agents.webp" alt="Glowpost AI agents, planned for version 1: the app sends a request to a FastAPI back end, the Growth Strategist plans the job and briefs five expert agents (Caption Writer, Librarian, Trend Researcher, Angle Coach, Set Builder), each using the creator's memory and a RAG knowledge library in Postgres with pgvector, and each calling its own OpenAI model." loading="lazy" width="2064" height="1808" />
          </a>
          <figcaption>The AI agents, as planned for version 1. Tap or click to open it full size.</figcaption>
        </figure>
      </article>

      {showDemo && <DemoModal onClose={() => setShowDemo(false)} />}
    </section>
  );
}
