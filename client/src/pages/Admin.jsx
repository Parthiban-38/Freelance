import { useCallback, useEffect, useState } from "react";
import { api, auth } from "../api.js";

export default function Admin() {
  const [loggedIn, setLoggedIn] = useState(Boolean(auth.token));

  const logout = () => {
    auth.clear();
    setLoggedIn(false);
  };

  return loggedIn
    ? <Dashboard onLogout={logout} />
    : <Login onSuccess={() => setLoggedIn(true)} />;
}

function Login({ onSuccess }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  async function submit(e) {
    e.preventDefault();
    setError("");
    try {
      const { token } = await api.login(form);
      auth.set(token);
      onSuccess();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className="page narrow">
      <h1>Admin login</h1>
      <form className="form" onSubmit={submit}>
        <label>
          Email address
          <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
        </label>
        <label>
          Password
          <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
        </label>
        <button className="btn" type="submit">Log in</button>
        {error && <p className="notice bad" role="alert">{error}</p>}
      </form>
    </section>
  );
}

function Dashboard({ onLogout }) {
  const [tab, setTab] = useState("inquiries");
  const [inquiries, setInquiries] = useState([]);
  const [projects, setProjects] = useState([]);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try {
      setError("");
      const [i, p] = await Promise.all([api.getInquiries(), api.getProjects()]);
      setInquiries(i);
      setProjects(p);
    } catch (err) {
      if (err.status === 401) return onLogout();
      setError(err.message);
    }
  }, [onLogout]);

  useEffect(() => { load(); }, [load]);

  const act = async (fn) => {
    try { await fn(); await load(); } catch (err) { setError(err.message); }
  };

  const saveProject = async (form) => {
    try {
      setError("");
      if (editing) await api.updateProject(editing._id, form);
      else await api.addProject(form);
      setEditing(null);
      await load();
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  };

  const removeProject = (p) => {
    if (!window.confirm("Delete this project?")) return;
    if (editing?._id === p._id) setEditing(null);
    act(() => api.deleteProject(p._id));
  };

  const newCount = inquiries.filter((i) => i.status === "new").length;

  return (
    <section className="page">
      <div className="admin-head">
        <h1>Dashboard</h1>
        <button className="btn btn-ghost btn-small" onClick={onLogout}>Log out</button>
      </div>

      <div className="filters" role="tablist">
        <button role="tab" aria-selected={tab === "inquiries"} className={tab === "inquiries" ? "on" : ""} onClick={() => setTab("inquiries")}>
          Inquiries ({newCount} new)
        </button>
        <button role="tab" aria-selected={tab === "projects"} className={tab === "projects" ? "on" : ""} onClick={() => setTab("projects")}>
          Projects ({projects.length})
        </button>
      </div>

      {error && <p className="notice bad" role="alert">{error}</p>}

      {tab === "inquiries" && (
        <div className="stack">
          {inquiries.length === 0 && <p>No inquiries yet. Messages from the contact form appear here.</p>}
          {inquiries.map((i) => (
            <article key={i._id} className="row-card">
              <header>
                <strong>{i.name}</strong>
                <a href={`mailto:${i.email}`}>{i.email}</a>
                <time dateTime={i.createdAt}>{new Date(i.createdAt).toLocaleString()}</time>
              </header>
              <p className="meta">{i.service} · Budget: {i.budget || "not given"}</p>
              <p>{i.message}</p>
              <footer>
                <label>
                  Status
                  <select value={i.status} onChange={(e) => act(() => api.updateInquiry(i._id, e.target.value))}>
                    <option value="new">New</option>
                    <option value="contacted">Contacted</option>
                    <option value="closed">Closed</option>
                  </select>
                </label>
                <button className="btn btn-ghost btn-small" onClick={() => window.confirm("Delete this inquiry?") && act(() => api.deleteInquiry(i._id))}>
                  Delete
                </button>
              </footer>
            </article>
          ))}
        </div>
      )}

      {tab === "projects" && (
        <>
          <ProjectForm key={editing?._id ?? "new"} editing={editing} onSave={saveProject} onCancel={() => setEditing(null)} />
          <div className="stack">
            {projects.length === 0 && <p>No projects yet. Add your first one above.</p>}
            {projects.map((p) => (
              <article key={p._id} className="row-card">
                <header><strong>{p.title}</strong><span className="meta">{p.category}</span></header>
                <p>{p.description}</p>
                {p.tags?.length > 0 && <p className="meta">{p.tags.join(" · ")}</p>}
                <footer>
                  <button className="btn btn-small" onClick={() => { setEditing(p); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
                    Edit
                  </button>
                  <button className="btn btn-ghost btn-small" onClick={() => removeProject(p)}>
                    Delete
                  </button>
                </footer>
              </article>
            ))}
          </div>
        </>
      )}
    </section>
  );
}

function ProjectForm({ editing, onSave, onCancel }) {
  const blank = { title: "", category: "Web development", description: "", tags: "", liveUrl: "", repoUrl: "" };
  const [form, setForm] = useState(
    editing
      ? {
          title: editing.title,
          category: editing.category,
          description: editing.description,
          tags: (editing.tags || []).join(", "),
          liveUrl: editing.liveUrl || "",
          repoUrl: editing.repoUrl || "",
        }
      : blank
  );
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    const ok = await onSave(form);
    if (ok && !editing) setForm(blank);
  }

  return (
    <form className="form admin-form" onSubmit={submit}>
      <h2>{editing ? `Edit: ${editing.title}` : "Add a project"}</h2>
      <label>Title<input name="title" value={form.title} onChange={update} required /></label>
      <label>
        Category
        <select name="category" value={form.category} onChange={update}>
          <option>Web development</option>
          <option>Backend and APIs</option>
          <option>Digital marketing</option>
        </select>
      </label>
      <label>Description<textarea name="description" rows="3" value={form.description} onChange={update} required /></label>
      <label>Tags (comma separated)<input name="tags" value={form.tags} onChange={update} placeholder="React, Node, MongoDB" /></label>
      <div className="form-row">
        <label>Live site URL<input name="liveUrl" type="url" value={form.liveUrl} onChange={update} /></label>
        <label>Code URL<input name="repoUrl" type="url" value={form.repoUrl} onChange={update} /></label>
      </div>
      <div className="actions">
        <button className="btn" type="submit">{editing ? "Save changes" : "Add project"}</button>
        {editing && <button className="btn btn-ghost" type="button" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}
