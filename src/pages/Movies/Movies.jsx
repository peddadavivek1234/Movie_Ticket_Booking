import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { FaFilm } from "react-icons/fa";
import MovieCard from "../../components/MovieCard/MovieCard";
import MovieFilters from "../../components/MovieFilters/MovieFilters";
import { movies } from "../../data/movies";
import "./Movies.css";

const Movies = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [genre, setGenre] = useState(searchParams.get("genre") || "All");
  const [language, setLanguage] = useState("All");
  const [sort, setSort] = useState("default");

  const genres = useMemo(() => {
    return [...new Set(movies.flatMap((movie) => movie.genre.split(",").map((item) => item.trim())))].sort();
  }, []);

  const languages = useMemo(() => {
    return [...new Set(movies.map((movie) => movie.language))].sort();
  }, []);

  const filteredMovies = useMemo(() => {
    let result = [...movies];

    if (search.trim()) {
      result = result.filter((movie) =>
        movie.title.toLowerCase().includes(search.trim().toLowerCase())
      );
    }

    if (genre !== "All") {
      result = result.filter((movie) =>
        movie.genre.toLowerCase().includes(genre.toLowerCase())
      );
    }

    if (language !== "All") {
      result = result.filter((movie) => movie.language === language);
    }

    if (sort === "rating") {
      result.sort((a, b) => Number(b.rating) - Number(a.rating));
    } else if (sort === "title") {
      result.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sort === "duration") {
      result.sort((a, b) => {
        const durationA = parseInt(a.duration, 10) || 0;
        const durationB = parseInt(b.duration, 10) || 0;
        return durationA - durationB;
      });
    }

    return result;
  }, [search, genre, language, sort]);

  const clearFilters = () => {
    setSearch("");
    setGenre("All");
    setLanguage("All");
    setSort("default");
    setSearchParams({});
  };

  const handleSearchChange = (value) => {
    setSearch(value);

    const params = new URLSearchParams(searchParams);

    if (value.trim()) {
      params.set("search", value);
    } else {
      params.delete("search");
    }

    setSearchParams(params, { replace: true });
  };

  const handleGenreChange = (value) => {
    setGenre(value);

    const params = new URLSearchParams(searchParams);

    if (value !== "All") {
      params.set("genre", value);
    } else {
      params.delete("genre");
    }

    setSearchParams(params, { replace: true });
  };

  return (
    <main className="movies-page">
      <section className="movies-page-header">
        <div className="movies-header-content">
          <span className="movies-eyebrow">
            <FaFilm /> EXPLORE CINEMA
          </span>
          <h1>Discover Movies</h1>
          <p>
            Explore your favorite movies and find your next big-screen
            experience.
          </p>
        </div>
      </section>

      <section className="movies-container">
        <div className="movies-section-heading">
          <div>
            <h2>All Movies</h2>
            <p>Find the perfect movie for your next outing.</p>
          </div>
          <span className="movie-count">
            {filteredMovies.length} Movies
          </span>
        </div>

        <MovieFilters
          search={search}
          setSearch={handleSearchChange}
          genre={genre}
          setGenre={handleGenreChange}
          language={language}
          setLanguage={setLanguage}
          sort={sort}
          setSort={setSort}
          genres={genres}
          languages={languages}
          clearFilters={clearFilters}
        />

        {filteredMovies.length > 0 ? (
          <div className="movies-grid">
            {filteredMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        ) : (
          <div className="no-movies-found">
            <FaFilm />
            <h3>No Movies Found</h3>
            <p>Try changing your search or filter options.</p>
            <button onClick={clearFilters}>Clear All Filters</button>
          </div>
        )}
      </section>
    </main>
  );
};

export default Movies;
