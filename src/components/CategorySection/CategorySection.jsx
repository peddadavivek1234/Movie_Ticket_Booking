import { Link } from "react-router-dom";
import { categories } from "../../data/movies";
import "./CategorySection.css";

const CategorySection = () => {
  return (
    <section className="category-section">
      <div className="category-header">
        <p>Explore Collections</p>
        <h2>Browse By Category</h2>
      </div>

      <div className="category-grid">
        {categories.map((category) => (
          <Link
            key={category.id}
            to={`/movies?genre=${encodeURIComponent(category.name)}`}
            className={`category-card category-${category.name.toLowerCase()}`}
          >
            <span className="category-icon">{category.icon}</span>
            <h3>{category.name}</h3>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default CategorySection;
