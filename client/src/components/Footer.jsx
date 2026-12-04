import { Link } from "react-router-dom";
import { site } from "../config.js";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          <strong>{site.name}</strong>
          <p>Freelance developer and digital marketer.</p>
        </div>
        <div className="footer-links">
          <Link to="/services">Services</Link>
          <Link to="/portfolio">Work</Link>
          <Link to="/contact">Contact</Link>
          <a href={site.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
        <small>© {new Date().getFullYear()} {site.name}. <Link to="/admin">Admin</Link></small>
      </div>
    </footer>
  );
}
