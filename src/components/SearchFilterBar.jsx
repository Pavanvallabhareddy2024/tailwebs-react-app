function SearchFilterBar({
  query,
  selectedCategory,
  categories,
  onQueryChange,
  onCategoryChange
}) {
  return (
    <div className="search-filter">
      <label className="sr-only" htmlFor="search">
        Search latest entries
      </label>
      <input
        id="search"
        type="search"
        value={query}
        placeholder="Search by title..."
        onChange={(e) => onQueryChange(e.target.value)}
      />
      <label className="sr-only" htmlFor="category">
        Filter by category
      </label>
      <select
        id="category"
        value={selectedCategory}
        onChange={(e) => onCategoryChange(e.target.value)}
      >
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>
    </div>
  );
}

export default SearchFilterBar;
