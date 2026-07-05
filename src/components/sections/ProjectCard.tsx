import type { Project } from '../../data/siteData';

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <div className="project-meta">
        <span>{project.category}</span>
        <span>{project.year}</span>
      </div>
      <h3>{project.title}</h3>
      <p>{project.excerpt}</p>
      <a href={project.href} className="card-link">
        Read more
      </a>
    </article>
  );
}
