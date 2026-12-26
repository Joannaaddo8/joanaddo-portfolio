import { Link } from "react-router-dom";
import { links } from "../data/links";

const jobs = [
  {
    title: "Backend Lead",
    org: "Budtenders Association (co-op placement)",
    dates: "Oct 2026 – Dec 2026",
    items: [
      "Led backend development for a training platform using Node.js, TypeScript, Next.js, Payload CMS and PostgreSQL.",
      "Reviewed and improved existing code for security, data integrity and reliability.",
      "Owned the automated test suite (Vitest) and used tests to prove that changes work.",
      "Managed database migrations and shipped through reviewed pull requests and a staging environment.",
    ],
  },
  {
    title: "Full Stack Developer",
    org: "Teamwork Global Associates",
    dates: "Jan 2026 – Present",
    items: [
      "Gathered requirements from the client's operations and technical managers, then designed, built and deployed a site and workforce management platform.",
      "Built the React + TypeScript web app (installable PWA), the Python/FastAPI REST API (SQLAlchemy, Alembic) and the PostgreSQL database, with role-based access for admins, managers and site staff.",
      "Built GPS and selfie check-in with site map boundaries, daily photo reports, manager dashboards and a live site map.",
      "Deployed with Docker on AWS Lightsail over HTTPS. GitHub Actions CI/CD runs pytest and Vitest on every change, with staging, one-click production releases and nightly backups.",
    ],
  },
  { title: "Customer Service & Marketing Assistant", org: "Garden Cleaners, Scarborough, ON", dates: "Feb 2023 – Dec 2025", items: [] },
];

const skills = ["Python", "TensorFlow / Keras", "FastAPI", "PostgreSQL", "SQLAlchemy", "LangGraph · RAG", "OpenAI API", "Gemini API", "React + TypeScript", "Node.js", "Docker", "AWS", "GitHub Actions", "pytest · Vitest"];

const cards = [
  ["Train", "Deep-learning models with TensorFlow/Keras, like a waste classifier at 83.4% accuracy."],
  ["Build", "APIs and backends with Python/FastAPI and PostgreSQL, shipped with Docker and CI/CD."],
  ["Test", "Automated tests from day one. ISTQB® certified, so I ask how software can fail before it ships."],
];

export default function About() {
  return (
    <>
      <div className="wrap"><Link to="/" className="back">← Back to home</Link></div>
      <section className="about">
        <div className="about-photo">
          <div className="photo-frame">
            <div className="glow" aria-hidden="true" />
            <div className="ring" aria-hidden="true" />
            <div className="inner"><img src="/images/joanna.webp" alt="Joanna Addo" width="800" height="940" /></div>
          </div>
        </div>
        <div className="about-text">
          <h2 className="page-title">About <em>me</em></h2>
          <p className="intro">I'm an AI and backend developer based in Toronto. I train deep-learning models, build the APIs and databases around them, and test them so they hold up in real use.</p>

          <p className="label">AI &amp; MACHINE LEARNING</p>
          <p>In a Centennial College course project, I led a 6-person team on the Smart Recycling Sorter, where I trained a MobileNetV2 image classifier with transfer learning to 83.4% test accuracy on unseen images. I automated its training and testing in a GitHub Actions pipeline, and built a Keras router for a LangGraph RAG chatbot.</p>
          <p>I'm now building Glowpost, an AI assistant for content creators: a FastAPI backend, a crew of 6 CrewAI agents and a RAG memory on Supabase Postgres + pgvector, planned as 9 two-week sprints with 181 test cases written first.</p>

          <p className="label">EXPERIENCE</p>
          {jobs.map((j) => (
            <div className="job" key={j.title}>
              <p className="job-title">{j.title} <span>· {j.org}</span></p>
              <p className="job-dates">{j.dates}</p>
              {j.items.length > 0 && <ul>{j.items.map((i) => <li key={i}>{i}</li>)}</ul>}
            </div>
          ))}

          <p className="label">TESTING</p>
          <p>As an ISTQB® Certified Tester, I ask how software can fail before it ships. I write testable requirements and test plans first, then build until the tests pass.</p>

          <p className="label">BACKGROUND</p>
          <p>I came to software from a business degree, so I think about the people who use what I build and the business problem behind it.</p>
          <p className="muted">Software Engineering Technology – Artificial Intelligence, Centennial College (GPA 4.15/4.5, graduating April 2027) · BBA, Sikkim Manipal University · ISTQB® Certified Tester Foundation Level</p>
          <div className="chips">{skills.map((s) => <span key={s}>{s}</span>)}</div>
        </div>
      </section>

      <section className="cards wrap">
        {cards.map(([t, d]) => (
          <div className="card" key={t}><p className="card-title">{t}</p><p>{d}</p></div>
        ))}
      </section>

      <section className="contact dark-band">
        <h2 className="page-title">Let's <em>talk</em></h2>
        <p className="lead">Hiring for an AI or backend developer? The quickest way to reach me is LinkedIn.</p>
        <div className="buttons">
          <a href={links.linkedin} className="pill solid" target="_blank" rel="noopener noreferrer">Message me on LinkedIn</a>
          <a href={links.github} className="pill" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={links.resume} className="pill" download="Joanna_Addo_Resume.pdf">Download resume (PDF)</a>
        </div>
      </section>
    </>
  );
}
