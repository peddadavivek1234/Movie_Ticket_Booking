import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaPlay, FaTicketAlt, FaSearch, FaStar } from "react-icons/fa";
import { movies } from "../../data/movies";
import "./HeroSection.css";

const HeroSection = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const featuredMovie = movies[0];

  const handleSearch = (e) => {
    e.preventDefault();

    if (search.trim()) {
      navigate(`/movies?search=${encodeURIComponent(search.trim())}`);
    }
  };

  return (
    <section className="hero-section">
      <img
        src={featuredMovie.banner}
        alt={featuredMovie.title}
        className="hero-background"
      />

      <div className="hero-overlay"></div>

      <div className="hero-container">
        <div className="hero-content">
          <span className="hero-label">
            <FaTicketAlt /> FEATURED MOVIE
          </span>

          <h1>{featuredMovie.title}</h1>

          <div className="hero-movie-info">
            <span className="hero-rating">
              <FaStar /> {featuredMovie.rating}/10
            </span>
            <span>{featuredMovie.genre}</span>
            <span>{featuredMovie.duration}</span>
            <span>{featuredMovie.language}</span>
          </div>

          <p className="hero-description">
            {featuredMovie.description}
          </p>

          <div className="hero-buttons">
            <button
              className="hero-book-btn"
              onClick={() => navigate(`/movie/${featuredMovie.id}`)}
            >
              <FaTicketAlt /> Book Tickets
            </button>

            <button
              className="hero-explore-btn"
              onClick={() => navigate(`/movie/${featuredMovie.id}`)}
            >
              <FaPlay /> Explore Movie
            </button>
          </div>

          <form className="hero-search" onSubmit={handleSearch}>
            <FaSearch />

            <input
              type="text"
              placeholder="Search your favourite movies..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <button type="submit">Search</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
