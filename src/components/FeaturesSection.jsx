const features = [
  {
    title: "Public Finance Stack",
    text: "Digital rails for billing, revenue, and transparent civic finance.",
    image:
      "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Citizen Services",
    text: "Omnichannel interfaces that make services accessible and responsive.",
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Decision Intelligence",
    text: "Actionable dashboards for data-driven governance decisions.",
    image:
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Open Platform APIs",
    text: "Modular and extensible components that accelerate innovation.",
    image:
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=800&q=80"
  }
];

function FeaturesSection() {
  return (
    <section id="solutions" className="section light">
      <div className="container">
        <div className="section-heading">
          <p className="kicker">Our Solutions</p>
          <h2>Scalable digital products for public impact</h2>
        </div>
        <div className="feature-grid">
          {features.map((item) => (
            <article className="feature-card" key={item.title}>
              <img src={item.image} alt={item.title} />
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturesSection;
