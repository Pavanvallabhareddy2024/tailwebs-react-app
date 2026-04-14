function AboutSection() {
  return (
    <section id="about" className="section">
      <div className="container about-grid">
        <div className="img-card">
          <img
            src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1200&q=80"
            alt="Leaders discussing digital transformation strategy"
          />
        </div>
        <div>
          <p className="kicker">20 years of impact</p>
          <h2>Sustaining change through institutions and technology</h2>
          <p className="muted">
            We combine policy, implementation, and product strategy to build lasting digital public infrastructure.
          </p>
          <p className="muted">
            Working with ecosystem partners, we improve service delivery in health, social protection, and urban
            governance.
          </p>
          <a className="btn-primary-solid" href="#contact">
            Partner With Us
          </a>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
