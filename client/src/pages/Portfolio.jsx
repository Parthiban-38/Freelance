import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api.js";
import ProjectCard from "../components/ProjectCard.jsx";

const filters = ["All", "Web development", "Backend and APIs", "Digital marketing"];

export default function Portfolio() {
  const [projects, setProjects] = useState([]);
  const [filter, setFilter] = useState("All");
  const [state, setState] = useState("loading");

  useEffect(() => {
    api.getProjects()
      .then((p) => { setProjects(p); setState("ready"); })
      .catch(() => setState("error"));
  }, []);

  const shown = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section className="page">
      <h1>Work</h1>
      <p className="lead">A selection of projects across web, backend and marketing.</p>

      <div className="filters" role="group" aria-label="Filter projects">
        {filters.map((f) => (
          <button key={f} className={f === filter ? "on" : ""} aria-pressed={f === filter} onClick={() => setFilter(f)}>
            {f}
          </button>
        ))}
      </div>

      {state === "loading" && <p>Loading projects...</p>}
      {state === "error" && (
        <p className="notice bad">Could not load projects. Check that the API and MongoDB are running.</p>
      )}
      {state === "ready" && shown.length === 0 && (
        <p>
          No projects here yet. Run <code>npm run seed</code> for sample projects, or add your own from
          the <Link to="/admin">admin page</Link>.
        </p>
      )}
      <div className="grid three">
        {shown.map((p) => <ProjectCard key={p._id} project={p} />)}
      </div>
    </section>
  );
}
