import HeroSection from "../../components/HeroSection/HeroSection";
import MovieSection from "../../components/MovieSection/MovieSection";
import CategorySection from "../../components/CategorySection/CategorySection";
import OffersSection from "../../components/OffersSection/OffersSection";
import { movies } from "../../data/movies";
import "./Home.css";

const Home = () => {
  const currentlyShowing = movies.filter(
    (movie) => movie.status === "Now Showing"
  );

  const upcomingMovies = movies.filter(
    (movie) => movie.status === "Coming Soon"
  );

  const popularMovies = [...movies]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 4);

  return (
    <main className="home-page">
      <HeroSection />

      <MovieSection
        title="Now Showing"
        subtitle="Watch It Now"
        movies={currentlyShowing}
      />

      <MovieSection
        title="Coming Soon"
        subtitle="Coming To Cinemas"
        movies={upcomingMovies}
      />

      <CategorySection />

      <MovieSection
        title="Popular Movies"
        subtitle="Audience Favorites"
        movies={popularMovies}
      />

      <OffersSection />
    </main>
  );
};

export default Home;
