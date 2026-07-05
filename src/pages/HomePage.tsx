import { HeroSection } from '../components/sections/HeroSection';
import { ProjectGrid } from '../components/sections/ProjectGrid';
import { TestimonialsSection } from '../components/sections/TestimonialsSection';
import { ContactSection } from '../components/sections/ContactSection';

export function HomePage() {
  return (
    <main>
      <HeroSection />
      <section id="about" className="section-block">
        <div className="container prose-block">
          <p className="eyebrow">Introduction & Core Content</p>
          <h2>About the author</h2>
          <p>
            Graham writes about Optimizely, technology, and development with a focus on
            practical, reusable content structures and clean presentation.
          </p>
        </div>
      </section>
      <ProjectGrid />
      <TestimonialsSection />
      <ContactSection />
    </main>
  );
}
