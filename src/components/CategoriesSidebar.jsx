import { useSearchParams } from "react-router-dom";

function CategoriesSidebar({ categories }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get("category") || "all";

  function selectCategory(category) {
    if (category === "all") {
      setSearchParams({});
      return;
    }

    setSearchParams({ category });
  }

  return (
    <aside className="categories-sidebar">
      <h2 className="categories-sidebar-title">Categories</h2>

      <ul className="categories-sidebar-list">
        <li>
          <button
            type="button"
            className={
              activeCategory === "all"
                ? "categories-sidebar-btn active"
                : "categories-sidebar-btn"
            }
            onClick={() => selectCategory("all")}
          >
            All Products
          </button>
        </li>

        {categories.map((category) => (
          <li key={category}>
            <button
              type="button"
              className={
                activeCategory === category
                  ? "categories-sidebar-btn active"
                  : "categories-sidebar-btn"
              }
              onClick={() => selectCategory(category)}
            >
              {category}
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
}

export default CategoriesSidebar;
