const supporters = ["Gates Foundation", "Omidyar", "Tata Trusts", "UNDP", "NASSCOM"];

function SupportersSection() {
  return (
    <section id="supporters" className="section">
      <div className="container">
        <h2 className="center">Our Supporters</h2>
        <div className="supporter-grid">
          {supporters.map((name) => (
            <div className="supporter-item" key={name}>
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SupportersSection;
