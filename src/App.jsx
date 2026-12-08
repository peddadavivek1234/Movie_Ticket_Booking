import { BrowserRouter, Routes, Route } from "react-router-dom";
import { MovieAppProvider } from "./context/MovieAppContext";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import Home from "./pages/Home/Home";
import Movies from "./pages/Movies/Movies";
import MovieDetails from "./pages/MovieDetails/MovieDetails";
import TheatreListing from "./pages/TheatreListing/TheatreListing";
import SeatSelection from "./pages/SeatSelection/SeatSelection";
import Booking from "./pages/Booking/Booking";
import BookingConfirmation from "./pages/BookingConfirmation/BookingConfirmation";
import MyBookings from "./pages/MyBookings/MyBookings";
import Profile from "./pages/Profile/Profile";

const App = () => {
  return (
    <MovieAppProvider>
      <BrowserRouter>
        <div className="app">
          <Navbar />

          <Routes>
            <Route path="/" element={<Home />} />

            <Route path="/movies" element={<Movies />} />

            <Route
              path="/movie/:id"
              element={<MovieDetails />}
            />

            <Route
              path="/theatres/:id"
              element={<TheatreListing />}
            />

            <Route
              path="/seats/:movieId/:theatreId"
              element={<SeatSelection />}
            />

            <Route
              path="/booking"
              element={<Booking />}
            />

            <Route
              path="/booking-confirmation"
              element={<BookingConfirmation />}
            />

            <Route
              path="/my-bookings"
              element={<MyBookings />}
            />

            <Route
              path="/profile"
              element={<Profile />}
            />

            <Route
              path="*"
              element={
                <div className="coming-soon-page">
                  <h1>404</h1>
                  <p>Page Not Found</p>
                </div>
              }
            />
          </Routes>

          <Footer />
        </div>
      </BrowserRouter>
    </MovieAppProvider>
  );
};

export default App;
