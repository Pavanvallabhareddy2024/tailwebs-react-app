import { useMemo } from "react";
import SearchFilterBar from "./SearchFilterBar";
import ProductCard from "./ProductCard";

function LatestSection({
  products,
  loading,
  query,
  selectedCategory,
  onQueryChange,
  onCategoryChange
}) {
  const categories = useMemo(() => {
    const unique = new Set(products.map((item) => item.category));
    return ["All", ...unique];
  }, [products]);

  const filtered = useMemo(() => {
    return products.filter((item) => {
      const titleMatch = item.title.toLowerCase().includes(query.toLowerCase());
      const categoryMatch = selectedCategory === "All" || item.category === selectedCategory;
      return titleMatch && categoryMatch;
    });
  }, [products, query, selectedCategory]);

  return (
    <section id="latest" className="section light">
      <div className="container">
        <div className="latest-head">
          <h2>Latest at eGov</h2>
          <a href="#">View all</a>
        </div>

        <SearchFilterBar
          query={query}
          selectedCategory={selectedCategory}
          categories={categories}
          onQueryChange={onQueryChange}
          onCategoryChange={onCategoryChange}
        />

        {loading ? (
          <p className="state">Loading latest updates...</p>
        ) : filtered.length === 0 ? (
          <p className="state">No results found. Try a different search or category.</p>
        ) : (
          <div className="latest-grid">
            {filtered.map((item) => (
              <ProductCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default LatestSection;
