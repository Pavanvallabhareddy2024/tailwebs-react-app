function StatsSection() {
  const stats = [
    { value: "13", label: "States" },
    { value: "200+", label: "Implementations" },
    { value: "210+", label: "Cities" },
    { value: "2 Bn", label: "Transactions" }
  ];

  return (
    <section className="impact section">
      <div className="container">
        <h2>1,000,000,100+ lives impacted</h2>
        <div className="stats-grid">
          {stats.map((stat) => (
            <article className="stat-card" key={stat.label}>
              <h3>{stat.value}</h3>
              <p>{stat.label}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default StatsSection;
