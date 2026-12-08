import { useParams, Link, Navigate } from "react-router-dom";
import {
  FaStar,
  FaClock,
  FaCalendarAlt,
  FaGlobe,
  FaTicketAlt,
  FaArrowLeft,
  FaPlay
} from "react-icons/fa";

import { movies } from "../../data/movies";
import "./MovieDetails.css";

const MovieDetails = () => {
  const { id } = useParams();

  const movie = movies.find(
    (item) => String(item.id) === String(id)
  );

  if (!movie) {
    return <Navigate to="/movies" replace />;
  }

  const cast = movie.cast || [
    { name: "Cast information coming soon", role: "Coming Soon" }
  ];

  return (
    <main className="movie-details-page">
      <section className="movie-details-hero">
        <img
          className="movie-details-banner"
          src={movie.banner || movie.poster}
          alt={movie.title}
        />

        <div className="movie-details-overlay"></div>

        <div className="movie-details-hero-content">
          <Link to="/movies" className="back-to-movies">
            <FaArrowLeft />
            Back to Movies
          </Link>

          <div className="movie-details-main">
            <div className="movie-details-poster-wrapper">
              <img
                src={movie.poster}
                alt={movie.title}
                className="movie-details-poster"
              />
            </div>

            <div className="movie-details-info">
              <span className="movie-details-label">
                {movie.status || "Now Showing"}
              </span>

              <h1>{movie.title}</h1>

              <div className="movie-details-rating">
                <FaStar />
                <strong>{movie.rating || "N/A"}</strong>
                <span>/ 10</span>
              </div>

              <div className="movie-details-meta">
                <span>{movie.genre || "Genre unavailable"}</span>

                <span>
                  {movie.language || "Language unavailable"}
                </span>

                <span>
                  <FaClock />
                  {movie.duration || "Duration unavailable"}
                </span>

                <span>
                  <FaCalendarAlt />
                  {movie.releaseDate || "Release date unavailable"}
                </span>
              </div>

              <p className="movie-details-description">
                {movie.description ||
                  "Movie description will be updated soon."}
              </p>

              <div className="movie-details-buttons">
                <Link
                  to={`/theatres/${movie.id}`}
                  className="book-tickets-btn"
                >
                  <FaTicketAlt />
                  Book Tickets
                </Link>

                <a
                  href="#movie-cast"
                  className="view-cast-btn"
                >
                  <FaPlay />
                  View Cast
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="movie-details-content">
        <div className="movie-about-section">
          <h2>About the Movie</h2>

          <p>
            {movie.description ||
              "More information about this movie will be available soon."}
          </p>
        </div>

        <div className="movie-information-section">
          <h2>Movie Information</h2>

          <div className="movie-information-grid">
            <div className="movie-information-card">
              <FaGlobe />

              <div>
                <span>Language</span>
                <strong>{movie.language || "Not Available"}</strong>
              </div>
            </div>

            <div className="movie-information-card">
              <FaClock />

              <div>
                <span>Duration</span>
                <strong>{movie.duration || "Not Available"}</strong>
              </div>
            </div>

            <div className="movie-information-card">
              <FaCalendarAlt />

              <div>
                <span>Release Date</span>
                <strong>{movie.releaseDate || "Not Available"}</strong>
              </div>
            </div>

            <div className="movie-information-card">
              <FaStar />

              <div>
                <span>Rating</span>
                <strong>{movie.rating || "Not Available"} / 10</strong>
              </div>
            </div>
          </div>
        </div>

        <div className="movie-cast-section" id="movie-cast">
          <h2>Cast & Crew</h2>

          <div className="movie-cast-grid">
            {cast.map((person, index) => {
              const personName =
                typeof person === "string"
                  ? person
                  : person.name;

              const personRole =
                typeof person === "string"
                  ? ""
                  : person.role;

              return (
                <div className="movie-cast-card" key={index}>
                  <div className="movie-cast-avatar">
                    {personName?.charAt(0).toUpperCase() || "?"}
                  </div>

                  <h3>{personName}</h3>

                  {personRole && <p>{personRole}</p>}
                </div>
              );
            })}
          </div>
        </div>

        <div className="movie-bottom-booking">
          <div>
            <h2>Ready for the Big Screen?</h2>
            <p>
              Choose your theatre and book your tickets now.
            </p>
          </div>

          <Link
            to={`/theatres/${movie.id}`}
            className="book-tickets-btn"
          >
            <FaTicketAlt />
            Book Tickets
          </Link>
        </div>
      </section>
    </main>
  );
};

export default MovieDetails;
