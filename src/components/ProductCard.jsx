function ProductCard({ item }) {
  return (
    <article className="latest-card">
      <img src={item.image} alt={item.title} />
      <span className="pill">{item.label}</span>
      <h3>{item.title}</h3>
      <p className="price">{item.price}</p>
      <p className="meta">
        {item.category} | {new Date(item.date).toLocaleDateString()}
      </p>
      <p>{item.description}</p>
    </article>
  );
}

export default ProductCard;
