import { links } from "../data/links";

export default function Resume() {
  return (
    <section className="resume-page">
      <div className="resume-head">
        <div>
          <h1 className="page-title">Resume</h1>
          <p className="lead">AI &amp; Backend Developer · Python, FastAPI, React, PostgreSQL, AI/ML</p>
        </div>
        <div className="buttons">
          <a href={links.resume} className="pill solid" download="Joanna_Addo_Resume.pdf">Download PDF resume</a>
          <a href={links.resume} className="pill" target="_blank" rel="noopener noreferrer">Open the PDF</a>
        </div>
      </div>
      <a className="resume-sheet" href="/images/resume.webp" target="_blank" rel="noopener noreferrer" title="Open full size">
        <img src="/images/resume.webp" width="1870" height="2420" alt="Joanna Addo's one-page resume: AI and backend developer in Toronto. Summary, technical skills, the Smart Recycling Sorter and site and workforce platform projects, work experience and education. Download the PDF for the full text." />
      </a>
      <p className="modal-hint resume-hint">Tap the page to see it full size.</p>
    </section>
  );
}
