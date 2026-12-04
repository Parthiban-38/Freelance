export default function ProjectCard({ project }) {
  return (
    <article className="project">
      <p className="project-cat">{project.category}</p>
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      {project.tags?.length > 0 && (
        <ul className="tags">
          {project.tags.map((t) => <li key={t}>{t}</li>)}
        </ul>
      )}
      {(project.liveUrl || project.repoUrl) && (
        <p className="project-links">
          {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer">View live site</a>}
          {project.repoUrl && <a href={project.repoUrl} target="_blank" rel="noreferrer">View code</a>}
        </p>
      )}
    </article>
  );
}
