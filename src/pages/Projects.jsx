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

function DiagramModal({ title, diagrams, start, onClose, screens }) {
  const closeRef = useModal(onClose);
  const [i, setI] = useState(start);
  const d = diagrams[i];
  const src = d.src || `/images/${d.file}.webp`;
  useEffect(() => {
    if (!screens) return;
    const onKey = (e) => {
      if (e.key === "ArrowRight") setI((n) => (n + 1) % diagrams.length);
      if (e.key === "ArrowLeft") setI((n) => (n - 1 + diagrams.length) % diagrams.length);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [screens, diagrams.length]);
  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label={title} onClick={onClose}>
      <div className="modal-inner wide" onClick={(e) => e.stopPropagation()}>
        <div className="modal-bar">
          {diagrams.length === 1 ? <span>{title}</span> : <div className="tabs" role="tablist">
            {diagrams.map((x, n) => (
              <button key={x.file} type="button" role="tab" aria-selected={n === i} className={n === i ? "on" : ""} onClick={() => setI(n)}>{x.label}</button>
            ))}
          </div>}
          <button ref={closeRef} type="button" className="modal-close" onClick={onClose} aria-label={screens ? "Close screenshots" : "Close diagrams"}>×</button>
        </div>
        {screens ? (
          <div className="shot-stage">
            <button type="button" className="shot-nav prev" onClick={() => setI((n) => (n - 1 + diagrams.length) % diagrams.length)} aria-label="Previous screenshot">‹</button>
            <img key={d.file} className={d.phone ? "shot phone" : "shot"} src={src} alt={d.alt} />
            <button type="button" className="shot-nav next" onClick={() => setI((n) => (n + 1) % diagrams.length)} aria-label="Next screenshot">›</button>
          </div>
        ) : (
          <a className="diagram-full" href={src} target="_blank" rel="noopener noreferrer" title="Open full size in a new tab">
            <img src={src} alt={d.alt} />
          </a>
        )}
        <p className="modal-hint">{screens ? `${i + 1} of ${diagrams.length} · ${d.caption} Sample content.` : "Tap the diagram to open it full size."}</p>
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

const glowDiagrams = [
  { file: "glowpost-architecture", label: "System architecture", alt: "Glowpost system architecture: iPhone (React Native) and web (React + Vite) apps call a FastAPI back end, which runs the CrewAI team and stores data in Supabase Postgres with pgvector." },
  { file: "glowpost-ai-agents", label: "AI agents", alt: "Glowpost AI agent architecture: the Growth Strategist leads and briefs expert agents, each using the creator's memory and a RAG knowledge library, with offline graders that check answer quality." },
  { file: "glowpost-data-model", label: "Data model", alt: "Glowpost data model: Supabase tables for profiles, onboarding answers, creator voice, weekly plans and the knowledge library, plus the Pydantic shapes the AI returns." },
];

const gs = (file, label, caption, alt, phone) => ({ file, label, caption, alt, phone, src: `/images/glowpost-screens/${file}.webp` });
const glowScreens = { title: "Glowpost app screens", screens: true, list: [
  gs("home-laptop", "Home", "Home: today's posts, a countdown to the next one, and a fresh idea to swipe.", "Glowpost home screen on a laptop: today's three planned posts, a countdown ring to the next post, a week bar showing 21 posts planned, a swipeable fresh idea card, and an Ask Glowpost bar for the Growth Strategist."),
  gs("sign-in-laptop", "Sign in", "Sign in with Apple, Google or email.", "Glowpost sign-in screen on a laptop: the glowing G logo and the line Glow it. Post it., beside a sign-in form with Apple, Google and email options."),
  gs("content-pillars-laptop", "Content pillars", "Content pillars the AI suggests from the creator's onboarding answers.", "Glowpost content pillars screen: four suggested themes, each with why it fits and post ideas, and a one-line positioning statement to approve."),
  gs("plan-week-laptop", "Plan the week", "The week plan the Growth Strategist suggests from those pillars.", "Glowpost Plan the week screen: a seven-day strip and today's three suggested posts with times, platforms and content pillars."),
  gs("home-phone", "Home on phone", "The same home screen on iPhone.", "Glowpost home screen on a phone: today's posts, the next-post countdown ring, the Ask Glowpost bar and a fresh idea card.", true),
] };

const diagramSets = {
  glow: { title: "Glowpost design diagrams", list: glowDiagrams },
  tga: { title: "Site and workforce platform: system architecture", list: [
    { file: "tga-architecture", label: "System architecture", alt: "Workforce platform architecture: site staff on phones and office users on laptops reach a Caddy HTTPS front door on an AWS Lightsail server, which runs production and staging web and API containers backed by PostgreSQL with nightly backups. A GitHub Actions pipeline tests every pull request, builds images and deploys to staging, then production in one click." },
  ] },
  srs: { title: "Smart Recycling Sorter: design diagrams", list: [
    { file: "srs-architecture", label: "System architecture", alt: "Smart Recycling Sorter architecture: a React front end calls a FastAPI back end with three parts: the MobileNetV2 image model, Gemini disposal tips, and a LangGraph recycling assistant whose neural-network router sends questions to RAG search, project facts or a polite fallback. GitHub Actions tests every pull request." },
    { file: "srs-ai-models", label: "AI models", alt: "Smart Recycling Sorter AI models. Image model: TrashNet photos split 1,769 train, 379 validation, 379 test; augmentation; MobileNetV2 pretrained on ImageNet with a new dropout and softmax head for 6 materials; two-phase training (head, then fine-tuning the top 30 layers); 83.4% test accuracy, macro F1 0.815. Assistant: MiniLM embedding into a Keras router (dense 64, dropout, softmax over 3 routes, 86% on test questions) that LangGraph uses to choose RAG search, project facts or a fallback." },
  ] },
};

const videos = {
  glow: { src: "/media/glowpost-demo.mp4", poster: "/images/glowpost-demo-cover.jpg", title: "Glowpost: demo" },
  tga: { src: "/media/teamwork-global-demo.mp4", title: "Site and workforce management platform: demo" },
  srs: { src: "/media/smart-recycler-demo.mp4", poster: "/images/srs-demo-cover.jpg", title: "Smart Recycling Sorter: demo" },
};

const filters = ["All", "AI", "Backend", "Client work"];

// The tech stack drawn as a flow, showing how the parts talk to each other.
function Flow({ steps, base }) {
  return (
    <div className="flow">
      <p className="built-label">How it fits together</p>
      <ol className="flow-steps">
        {steps.map(([name, role], i) => (
          <li key={name}>
            {i > 0 && <span className="flow-arrow" aria-hidden="true">⇅</span>}
            <span className="flow-node"><b>{name}</b><small>{role}</small></span>
          </li>
        ))}
      </ol>
      {base && <p className="flow-base">{base}</p>}
    </div>
  );
}

export default function Projects() {
  const [video, setVideo] = useState(null);
  const [diagram, setDiagram] = useState(null);
  const [filter, setFilter] = useState("All");
  const show = (tags) => filter === "All" || tags.includes(filter);

  // With a mouse, the card tilts towards the pointer like a mirror.
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cards = [...document.querySelectorAll(".pcard")];
    const move = (e) => {
      const c = e.currentTarget, r = c.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty("--ry", `${((x - 0.5) * 7).toFixed(2)}deg`);
      c.style.setProperty("--rx", `${((0.5 - y) * 5).toFixed(2)}deg`);
    };
    const leave = (e) => ["--rx", "--ry"].forEach((v) => e.currentTarget.style.removeProperty(v));
    cards.forEach((c) => { c.addEventListener("pointermove", move); c.addEventListener("pointerleave", leave); });
    return () => cards.forEach((c) => { c.removeEventListener("pointermove", move); c.removeEventListener("pointerleave", leave); });
  }, [filter]);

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

      <div className="pgrid">
        {show(["AI", "Backend"]) && (
          <Reveal as="article" className="pcard glow">
            <button type="button" className="pcard-media" onClick={() => setVideo(videos.glow)} aria-label="Play the Glowpost demo video">
              <img src="/images/glowpost-screens/home-card.webp" alt="Demo still: the Glowpost home screen on a laptop" loading="lazy" width="960" height="600" />
              <span className="play">▶</span>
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
              <p className="soft-note">Next: the other planned agents and a live app.</p>
              <div className="mini-stats">
                <div><Counter to={181} /><small>test cases written first</small></div>
              </div>
              <Flow steps={[["React Native · React + TypeScript", "iPhone and web apps"], ["FastAPI", "the API the apps call"], ["CrewAI agents", "Growth Strategist, Caption Writer"], ["Supabase Postgres + pgvector", "data and RAG memory"]]} />
              <div className="btns">
                <button type="button" className="b b-lilac" onClick={() => setVideo(videos.glow)}>▶ Demo video (3:12)</button>
                <button type="button" className="b b-lilac-o" onClick={() => setDiagram(glowScreens)}>▣ App screens (5)</button>
                <button type="button" className="b b-lilac-o" onClick={() => setDiagram(diagramSets.glow)}>◧ Architecture diagrams</button>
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
              <Flow steps={[["React + TypeScript PWA", "staff phones and office dashboards"], ["FastAPI REST API", "roles, check-ins, photo reports"], ["PostgreSQL 16", "production and staging data"]]} base="Runs in Docker on AWS · GitHub Actions CI/CD · nightly backups" />
              <div className="btns">
                <button type="button" className="b b-peach-o" onClick={() => setDiagram(diagramSets.tga)}>◧ Architecture diagram</button>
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
              <Flow steps={[["React front end", "built by teammates"], ["FastAPI", "/predict and /chat"], ["MobileNetV2 · TensorFlow/Keras", "image model: photo to material"], ["LangGraph + Keras router", "chatbot: RAG on Toronto's rules"]]} base="Tested and trained in GitHub Actions CI/CD" />
              <div className="btns">
                <button type="button" className="b b-green-o" onClick={() => setDiagram(diagramSets.srs)}>◧ Architecture &amp; AI diagrams</button>
                <button type="button" className="b b-green" onClick={() => setVideo(videos.srs)}>▶ Demo video (1:40)</button>
                <span className="b b-soon" aria-disabled="true">↗ Live app · soon</span>
              </div>
            </div>
          </Reveal>
        )}
      </div>

      {video && <VideoModal video={video} onClose={() => setVideo(null)} />}
      {diagram && <DiagramModal title={diagram.title} diagrams={diagram.list} start={0} screens={diagram.screens} onClose={() => setDiagram(null)} />}
    </section>
  );
}
