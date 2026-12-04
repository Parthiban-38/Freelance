import { Link } from "react-router-dom";
import { services } from "../config.js";

const process = [
  { title: "Discovery call", text: "We agree on goals, scope and budget. You get a written summary after." },
  { title: "Fixed quote", text: "One price and a delivery date, so there are no surprises." },
  { title: "Build in stages", text: "You see working progress every week and give feedback early." },
  { title: "Launch and support", text: "I deploy it, train you to use it and stay available for fixes." },
];

export default function Services() {
  return (
    <section className="page">
      <h1>Services</h1>
      <p className="lead">Pick one service or combine them. Everything is scoped and priced before work starts.</p>

      {services.map((s) => (
        <article key={s.id} className="service-block" id={s.id}>
          <div>
            <h2>{s.label}</h2>
            <p>{s.summary}</p>
            <p className="meta">Typical turnaround: <strong>{s.timeline}</strong></p>
            <Link to={`/contact?service=${encodeURIComponent(s.label)}`} className="btn btn-small">
              Ask about {s.label.toLowerCase()}
            </Link>
          </div>
          <div>
            <h3>What you get</h3>
            <ul className="checks">{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
            <h3>Tools</h3>
            <ul className="tags">{s.tools.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        </article>
      ))}

      <h2 className="process-title">How a project runs</h2>
      <ol className="process">
        {process.map((p) => (
          <li key={p.title}>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
