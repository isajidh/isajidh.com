import { ProjectGrid } from '../components/sections/ProjectGrid';

export function ProjectsPage() {
  return (
    <main>
      <section className="section-block">
        <div className="container prose-block">
          <p className="eyebrow">Projects page</p>
          <h1>All projects</h1>
          <p>Filter and explore work by topic.</p>
        </div>
      </section>
      <ProjectGrid />
    </main>
  );
}
