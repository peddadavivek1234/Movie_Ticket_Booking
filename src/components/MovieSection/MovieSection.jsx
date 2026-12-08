import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import MovieCard from "../MovieCard/MovieCard";
import "./MovieSection.css";

const MovieSection = ({ title, subtitle, movies }) => {
  if (!movies || movies.length === 0) {
    return null;
  }

  return (
    <section className="movie-section">
      <div className="movie-section-header">
        <div>
          <p className="movie-section-subtitle">{subtitle}</p>
          <h2>{title}</h2>
        </div>

        <Link to="/movies" className="view-all-link">
          View All <FaArrowRight />
        </Link>
      </div>

      <div className="movie-grid">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
};

export default MovieSection;
