import { Link, NavLink } from "react-router-dom";

export default function Header() {
  return (
    <header className="header">
      <Link to="/" className="monogram" aria-label="Joanna Addo, home">JA</Link>
      <nav className="nav" aria-label="Main">
        <NavLink to="/" end className="pill nav-pill">Home</NavLink>
        <NavLink to="/projects" className="pill nav-pill">Projects</NavLink>
        <NavLink to="/about" className="pill nav-pill">About me</NavLink>
        <NavLink to="/resume" className="pill nav-pill solid">Resume</NavLink>
      </nav>
    </header>
  );
}
