import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

const reduceMotion = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

function useModal(onClose) {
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
  return closeRef;
}

function VideoModal({ video, onClose }) {
  const closeRef = useModal(onClose);
  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label={video.title} onClick={onClose}>
      <div className="modal-inner" onClick={(e) => e.stopPropagation()}>
        <div className="modal-bar">
          <span>{video.title}</span>
          <button ref={closeRef} type="button" className="modal-close" onClick={onClose} aria-label="Close video">×</button>
        </div>
        <video src={video.src} poster={video.poster} controls autoPlay playsInline preload="metadata" />
      </div>
    </div>
  );
}

function DiagramModal({ title, diagrams, start, onClose }) {
  const closeRef = useModal(onClose);
  const [i, setI] = useState(start);
  const d = diagrams[i];
  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label={title} onClick={onClose}>
      <div className="modal-inner wide" onClick={(e) => e.stopPropagation()}>
        <div className="modal-bar">
          {diagrams.length === 1 ? <span>{title}</span> : <div className="tabs" role="tablist">
            {diagrams.map((x, n) => (
              <button key={x.file} type="button" role="tab" aria-selected={n === i} className={n === i ? "on" : ""} onClick={() => setI(n)}>{x.label}</button>
            ))}
          </div>}
          <button ref={closeRef} type="button" className="modal-close" onClick={onClose} aria-label="Close diagrams">×</button>
        </div>
        <a className="diagram-full" href={`/images/${d.file}.webp`} target="_blank" rel="noopener noreferrer" title="Open full size in a new tab">
          <img src={`/images/${d.file}.webp`} alt={d.alt} />
        </a>
        <p className="modal-hint">Tap the diagram to open it full size.</p>
      </div>
    </div>
  );
}

function Counter({ to, decimals = 0, suffix = "" }) {
  const ref = useRef(null);
  const [val, setVal] = useState(reduceMotion() ? to : 0);
  useEffect(() => {
    if (reduceMotion()) return;
    const el = ref.current;
    let raf;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (t) => {
        const p = Math.min(1, (t - t0) / 1100);
        setVal(to * (1 - Math.pow(1 - p, 3)));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, { threshold: 0.5 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to]);
  return <b ref={ref}>{val.toFixed(decimals)}{suffix}</b>;
}

function Reveal({ as: Tag = "div", className = "", children, ...rest }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(reduceMotion());
  useEffect(() => {
    if (shown) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setShown(true); io.disconnect(); }
    }, { threshold: 0.12 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [shown]);
  return <Tag ref={ref} className={`${className} reveal${shown ? " in" : ""}`} {...rest}>{children}</Tag>;
}

function Slider({ children }) {
  const ref = useRef(null);
  const [state, setState] = useState({ more: false, start: true, end: true });
  const update = () => {
    const el = ref.current;
    if (!el) return;
    const more = el.scrollWidth > el.clientWidth + 4;
    setState({ more, start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
  };
  useEffect(() => {
    const el = ref.current;
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    [...el.children].forEach((c) => ro.observe(c));
    el.addEventListener("scroll", update, { passive: true });
    return () => { ro.disconnect(); el.removeEventListener("scroll", update); };
  });
  const go = (dir) => {
    const el = ref.current;
    const card = el.firstElementChild;
    const step = card ? card.getBoundingClientRect().width + 24 : el.clientWidth;
    el.scrollBy({ left: dir * step, behavior: reduceMotion() ? "auto" : "smooth" });
  };
  const onKey = (e) => {
    if (e.target !== ref.current) return;
    if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
  };
  return (
    <div className={`slider${state.more ? " has-more" : ""}`}>
      {state.more && (
        <div className="slider-nav">
          <button type="button" className="arrow" onClick={() => go(-1)} disabled={state.start} aria-label="Previous projects">←</button>
          <button type="button" className="arrow" onClick={() => go(1)} disabled={state.end} aria-label="More projects">→</button>
        </div>
      )}
      <div ref={ref} className={`pgrid${state.end ? "" : " fade-r"}${state.start ? "" : " fade-l"}`} role="region" aria-label="Projects" tabIndex={state.more ? 0 : -1} onKeyDown={onKey}>
        {children}
      </div>
    </div>
  );
}

const glowDiagrams = [
  { file: "glowpost-architecture", label: "System architecture", alt: "Glowpost system architecture: iPhone (React Native) and web (React + Vite) apps call a FastAPI back end, which runs the CrewAI team and stores data in Supabase Postgres with pgvector." },
  { file: "glowpost-ai-agents", label: "AI agents", alt: "Glowpost AI agent architecture: the Growth Strategist leads and briefs expert agents, each using the creator's memory and a RAG knowledge library, with offline graders that check answer quality." },
  { file: "glowpost-data-model", label: "Data model", alt: "Glowpost data model: Supabase tables for profiles, onboarding answers, creator voice, weekly plans and the knowledge library, plus the Pydantic shapes the AI returns." },
];

const diagramSets = {
  glow: { title: "Glowpost design diagrams", list: glowDiagrams },
  srs: { title: "Smart Recycling Sorter: system architecture", list: [
    { file: "srs-architecture", label: "System architecture", alt: "Smart Recycling Sorter architecture: a React front end calls a FastAPI back end with three parts: the MobileNetV2 image model, Gemini disposal tips, and a LangGraph recycling assistant whose neural-network router sends questions to RAG search, project facts or a polite fallback. GitHub Actions tests every pull request." },
  ] },
};

const videos = {
  tga: { src: "/media/teamwork-global-demo.mp4", title: "Site and workforce management platform: demo" },
  srs: { src: "/media/smart-recycler-demo.mp4", poster: "/images/srs-demo-cover.jpg", title: "Smart Recycling Sorter: demo" },
};

const filters = ["All", "AI", "Backend", "Client work"];

export default function Projects() {
  const [video, setVideo] = useState(null);
  const [diagram, setDiagram] = useState(null);
  const [filter, setFilter] = useState("All");
  const show = (tags) => filter === "All" || tags.includes(filter);

  // On touch screens, the card in the middle of the screen comes forward.
  useEffect(() => {
    if (!window.matchMedia("(hover: none)").matches) return;
    const cards = [...document.querySelectorAll(".pcard")];
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) e.target.setAttribute("data-active", "");
        else e.target.removeAttribute("data-active");
      });
    }, { rootMargin: "-45% 0px -45% 0px" });
    cards.forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, [filter]);

  return (
    <section className="projects">
      <Link to="/" className="back">← Back to home</Link>
      <h2 className="page-title">My <em>projects</em></h2>
      <p className="lead">AI and backend work, from requirements to tested, running software.</p>

      <div className="filters" role="group" aria-label="Filter projects">
        {filters.map((f) => (
          <button key={f} type="button" className={f === filter ? "on" : ""} aria-pressed={f === filter} onClick={() => setFilter(f)}>{f}</button>
        ))}
      </div>

      <Slider>
        {show(["AI", "Backend"]) && (
          <Reveal as="article" className="pcard glow">
            <button type="button" className="pcard-media" onClick={() => setDiagram(diagramSets.glow)} aria-label="Open the Glowpost architecture diagrams">
              <img src="/images/glowpost.jpg" alt="Glowpost sign-in screens on laptop and phone" loading="lazy" width="900" height="470" />
            </button>
            <div className="pcard-text">
              <p className="meta">AI · Personal project · In progress</p>
              <h3>Glowpost</h3>
              <p>An AI assistant for content creators, on iPhone and the web. I wrote the requirements and 181 test cases first, then designed a FastAPI backend with CrewAI agents and a RAG memory in Supabase.</p>
              <p className="built-label">Built so far</p>
              <ul className="built">
                <li>Growth Strategist agent that answers creators in the Ask Glowpost chat</li>
                <li>Caption Writer agent</li>
                <li>Two offline graders that check answer quality</li>
                <li>System, AI agent and data model designs (see the diagrams)</li>
              </ul>
              <p className="soft-note">Next: the other planned agents, a live app and a demo video.</p>
              <div className="mini-stats">
                <div><Counter to={181} /><small>test cases written first</small></div>
              </div>
              <div className="tags"><span>FastAPI</span><span>CrewAI</span><span>RAG · pgvector</span><span>Supabase</span><span>React Native</span><span>React + TypeScript</span></div>
              <div className="btns">
                <button type="button" className="b b-lilac" onClick={() => setDiagram(diagramSets.glow)}>◧ Architecture diagrams</button>
                <span className="b b-soon" aria-disabled="true">↗ Live app · soon</span>
                <span className="b b-soon" aria-disabled="true">▶ Demo video · soon</span>
              </div>
            </div>
          </Reveal>
        )}
        {show(["Backend", "Client work"]) && (
          <Reveal as="article" className="pcard tga">
            <button type="button" className="pcard-media" onClick={() => setVideo(videos.tga)} aria-label="Play the platform demo video">
              <img src="/images/tga-platform-screens.jpg" alt="Platform screens: admin dashboard, site map, notice board, manager dashboard, site staff and sign in" loading="lazy" width="1400" height="715" />
              <span className="play">▶</span>
            </button>
            <div className="pcard-text">
              <p className="meta">Full stack · Client work · Teamwork Global Associates, 2026</p>
              <h3>Site and workforce management platform</h3>
              <p>The client had sites in several regions and no day-to-day view of who was on site or which site needed attention. I gathered the requirements from their managers, then designed, built and deployed the platform.</p>
              <p className="built-label">What I built</p>
              <ul className="built">
                <li>GPS and selfie check-in, with late or out-of-area check-ins flagged</li>
                <li>Daily photo reports that managers approve or send back</li>
                <li>Admin and manager dashboards with a live site map, and urgent notices to staff phones</li>
                <li>Role-based access for admins, managers and site staff</li>
                <li>Docker on AWS over HTTPS, CI/CD to staging then one-click production, nightly backups</li>
              </ul>
              <div className="tags"><span>React + TypeScript</span><span>FastAPI</span><span>PostgreSQL</span><span>Docker on AWS</span><span>GitHub Actions</span></div>
              <div className="btns">
                <button type="button" className="b b-peach" onClick={() => setVideo(videos.tga)}>▶ Demo video (5:33)</button>
              </div>
              <p className="note">Screens use sample data.</p>
            </div>
          </Reveal>
        )}

        {show(["AI"]) && (
          <Reveal as="article" className="pcard srs">
            <button type="button" className="pcard-media" onClick={() => setVideo(videos.srs)} aria-label="Play the Smart Recycling Sorter demo video">
              <img src="/images/srs-demo-cover.jpg" alt="Demo still: the app classifies a bottle as plastic, 68% confident" loading="lazy" width="1280" height="720" />
              <span className="play">▶</span>
            </button>
            <div className="pcard-text">
              <p className="meta">AI · School project · Team lead of 6 · Centennial College, Fall 2026</p>
              <h3>Smart Recycling Sorter</h3>
              <p>Snap a photo of your trash and the app tells you which Toronto bin it goes in. I led a team of 6, shared out the work, and built the AI behind it.</p>
              <p className="built-label">What I built</p>
              <ul className="built">
                <li>Chose the data source and finished the data transformation</li>
                <li>Built and trained the image model (MobileNetV2 with transfer learning) to sort waste into 6 materials</li>
                <li>Set up CI/CD in GitHub Actions that retests the model and API on every pull request</li>
                <li>Built the chatbot: RAG on Toronto's waste rules, with a neural-network router that turns away off-topic questions</li>
              </ul>
              <p className="soft-note">Next: teach it organic waste, and more real-life photos, since crumpled paper still fools it. Teammates built the backend, the front end and the data extraction.</p>
              <div className="mini-stats">
                <div><Counter to={83.4} decimals={1} suffix="%" /><small>accuracy on 379 unseen photos</small></div>
                <div><Counter to={0.815} decimals={3} /><small>macro F1 across all 6 materials</small></div>
              </div>
              <div className="tags"><span>TensorFlow / Keras</span><span>MobileNetV2</span><span>FastAPI</span><span>LangGraph</span><span>GitHub Actions</span></div>
              <div className="btns">
                <button type="button" className="b b-green-o" onClick={() => setDiagram(diagramSets.srs)}>◧ Architecture diagram</button>
                <button type="button" className="b b-green" onClick={() => setVideo(videos.srs)}>▶ Demo video (1:40)</button>
                <span className="b b-soon" aria-disabled="true">↗ Live app · soon</span>
              </div>
            </div>
          </Reveal>
        )}
      </Slider>

      {video && <VideoModal video={video} onClose={() => setVideo(null)} />}
      {diagram && <DiagramModal title={diagram.title} diagrams={diagram.list} start={0} onClose={() => setDiagram(null)} />}
    </section>
  );
}
