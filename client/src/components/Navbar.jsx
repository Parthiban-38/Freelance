import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { site } from "../config.js";

const links = [
  { to: "/services", label: "Services" },
  { to: "/portfolio", label: "Work" },
  { to: "/about", label: "About" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="nav">
      <div className="nav-inner">
        <Link to="/" className="brand" onClick={close}>{site.name}</Link>

        <button
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>

        <nav id="site-menu" className={`menu ${open ? "open" : ""}`} aria-label="Main">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} onClick={close}>{l.label}</NavLink>
          ))}
          <Link to="/contact" className="btn btn-small" onClick={close}>Start a project</Link>
        </nav>
      </div>
    </header>
  );
}
