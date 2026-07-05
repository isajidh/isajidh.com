import { testimonials } from '../../data/siteData';

export function TestimonialsSection() {
  return (
    <section className="section-block muted-block">
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Kudos / Testimonials</p>
            <h2>Trusted by collaborators</h2>
          </div>
        </div>

        <div className="testimonial-card">
          {testimonials.map((item) => (
            <blockquote key={item.name}>
              <p>“{item.quote}”</p>
              <footer>
                <strong>{item.name}</strong> — {item.title}, {item.company}
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
