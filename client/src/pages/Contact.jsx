import ContactForm from "../components/ContactForm.jsx";
import { site } from "../config.js";

export default function Contact() {
  return (
    <section className="page contact">
      <div>
        <h1>Start a project</h1>
        <p className="lead">Share a few details and I will reply within one business day.</p>
        <ul className="contact-list">
          <li>Email: <a href={`mailto:${site.email}`}>{site.email}</a></li>
          <li><a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
          <li><a href={site.github} target="_blank" rel="noreferrer">GitHub</a></li>
        </ul>
      </div>
      <ContactForm />
    </section>
  );
}
