function CTASection() {
  return (
    <section className="section cta">
      <div className="container cta-grid">
        <div>
          <p className="kicker cyan">DIGIT</p>
          <h2>An open-source technology-for-good platform</h2>
          <p>
            Build and deploy secure, interoperable, and scalable digital products with a modern implementation
            framework.
          </p>
          <a className="btn-light-solid" href="#">
            Explore Platform
          </a>
        </div>
        <div className="img-card">
          <img
            src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80"
            alt="Professional using digital platform on mobile"
          />
        </div>
      </div>
    </section>
  );
}

export default CTASection;
