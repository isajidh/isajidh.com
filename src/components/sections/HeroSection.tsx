import { ArrowRight } from 'lucide-react';
import { profile } from '../../data/siteData';

export function HeroSection() {
  return (
    <section className="hero-section">
      <div className="container hero-grid">
        <div>
          <p className="eyebrow">Personal Profile</p>
          <h1 className="hero-title">{profile.name}</h1>
          <p className="hero-subtitle">{profile.subtitle}</p>
          <p className="hero-copy">{profile.intro}</p>
          <div className="hero-actions">
            <a href="#projects" className="button primary">
              Start Reading <ArrowRight size={16} />
            </a>
            <a href="#about" className="button secondary">
              About
            </a>
          </div>
        </div>

        <aside className="hero-panel">
          <p className="panel-label">I write about</p>
          <div className="topic-list">
            {profile.topics.map((topic) => (
              <span key={topic} className="topic-pill">
                {topic}
              </span>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
