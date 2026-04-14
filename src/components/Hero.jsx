function Hero() {
  return (
    <section className="hero section">
      <div className="container hero-grid">
        <div>
          <p className="kicker">Building for Bharat</p>
          <h1>20 years of digital transformation in India. It's possible.</h1>
          <p className="muted">
            eGov Foundation works with governments and institutions to deliver scalable, inclusive digital public
            infrastructure.
          </p>
          <div className="hero-actions">
            <a className="btn-primary-solid" href="#latest">
              Explore Work
            </a>
            <a className="btn-outline" href="#about">
              Learn More
            </a>
          </div>
        </div>
        <div className="img-card">
          <img
            src="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1200&q=80"
            alt="People collaborating for digital public infrastructure"
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;
