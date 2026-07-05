export function ContactSection() {
  return (
    <section id="contact" className="section-block contact-block">
      <div className="container contact-inner">
        <div>
          <p className="eyebrow">Newsletter / Subscription</p>
          <h2>Want to stay updated?</h2>
          <p className="contact-copy">
            Reach out for collaboration, blog updates, and new project releases.
          </p>
        </div>
        <form className="subscription-form">
          <input type="email" aria-label="Email address" placeholder="Email address" />
          <button type="submit" className="button primary">
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}
