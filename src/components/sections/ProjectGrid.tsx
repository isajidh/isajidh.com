import { useMemo, useState } from 'react';
import { projects } from '../../data/siteData';
import { ProjectCard } from './ProjectCard';

const categories = ['All', 'Optimizely', 'Technology', 'Development'] as const;

export function ProjectGrid() {
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]>('All');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return projects;
    return projects.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="projects" className="section-block">
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Latest Articles / Recent Posts</p>
            <h2>Browse by category</h2>
          </div>
          <div className="filter-bar" role="tablist" aria-label="Project categories">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={`filter-button ${activeCategory === category ? 'active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="grid-layout">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
