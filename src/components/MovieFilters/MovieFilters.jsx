import { FaSearch, FaFilter, FaTimes } from "react-icons/fa";
import "./MovieFilters.css";

const MovieFilters = ({
  search,
  setSearch,
  genre,
  setGenre,
  language,
  setLanguage,
  sort,
  setSort,
  genres,
  languages,
  clearFilters
}) => {
  return (
    <div className="movie-filters">
      <div className="movie-search-box">
        <FaSearch />
        <input
          type="text"
          placeholder="Search movies by title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="filter-controls">
        <div className="filter-item">
          <FaFilter />
          <select value={genre} onChange={(e) => setGenre(e.target.value)}>
            <option value="All">All Genres</option>
            {genres.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-item">
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            <option value="All">All Languages</option>
            {languages.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-item">
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="default">Sort By</option>
            <option value="rating">Top Rated</option>
            <option value="title">Name: A to Z</option>
            <option value="duration">Duration</option>
          </select>
        </div>

        <button className="clear-filters-btn" onClick={clearFilters}>
          <FaTimes />
          Clear Filters
        </button>
      </div>
    </div>
  );
};

export default MovieFilters;
