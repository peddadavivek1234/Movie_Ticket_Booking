import { Link } from "react-router-dom";
import { FaStar, FaClock, FaTicketAlt } from "react-icons/fa";
import "./MovieCard.css";

const MovieCard = ({ movie }) => {
  return (
    <div className="movie-card">
      <div className="movie-poster-wrapper">
        <img
          src={movie.poster}
          alt={movie.title}
          className="movie-poster"
          loading="lazy"
        />

        <span className={`movie-status ${
          movie.status === "Now Showing" ? "now-showing" : "coming-soon"
        }`}>
          {movie.status}
        </span>

        <span className="movie-rating">
          <FaStar /> {movie.rating}
        </span>

        <div className="movie-hover">
          <Link to={`/movie/${movie.id}`}>
            View Details
          </Link>
        </div>
      </div>

      <div className="movie-card-content">
        <h3>{movie.title}</h3>

        <p className="movie-genre">{movie.genre}</p>

        <div className="movie-meta">
          <span>{movie.language}</span>
          <span><FaClock /> {movie.duration}</span>
        </div>

        <div className="movie-card-bottom">
          <span>
            {new Date(movie.releaseDate).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "short",
              year: "numeric"
            })}
          </span>

          <Link to={`/movie/${movie.id}`}>
            <FaTicketAlt /> Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
