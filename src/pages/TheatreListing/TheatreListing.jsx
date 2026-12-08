import { useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import {
  FaMapMarkerAlt,
  FaClock,
  FaCalendarAlt,
  FaFilm,
  FaTicketAlt,
  FaChevronRight
} from "react-icons/fa";

import { movies } from "../../data/movies";
import "./TheatreListing.css";

const theatres = [
  {
    id: "1",
    name: "PVR Cinemas",
    location: "City Centre Mall",
    address: "Main Road, City Centre",
    facilities: ["Parking", "Food Court", "Dolby Atmos"],
    formats: ["2D", "3D"],
    shows: [
      { id: "s1", time: "10:00 AM", price: 180 },
      { id: "s2", time: "1:30 PM", price: 200 },
      { id: "s3", time: "6:00 PM", price: 220 },
      { id: "s4", time: "9:30 PM", price: 220 }
    ]
  },
  {
    id: "2",
    name: "INOX Movies",
    location: "Grand Shopping Mall",
    address: "Market Road, Grand Mall",
    facilities: ["Parking", "Food Court", "Recliner"],
    formats: ["2D", "3D", "IMAX"],
    shows: [
      { id: "s5", time: "9:30 AM", price: 170 },
      { id: "s6", time: "12:45 PM", price: 190 },
      { id: "s7", time: "4:30 PM", price: 210 },
      { id: "s8", time: "8:15 PM", price: 230 }
    ]
  },
  {
    id: "3",
    name: "Cinepolis",
    location: "Central Mall",
    address: "Beach Road, Central Mall",
    facilities: ["Parking", "Food Court", "Premium Seats"],
    formats: ["2D", "3D"],
    shows: [
      { id: "s9", time: "10:30 AM", price: 160 },
      { id: "s10", time: "2:00 PM", price: 190 },
      { id: "s11", time: "5:45 PM", price: 210 },
      { id: "s12", time: "9:00 PM", price: 220 }
    ]
  }
];

const getLocalDate = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const TheatreListing = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const movieId = id;

  const movie =
    location.state?.movie ||
    movies.find((item) => String(item.id) === String(movieId));

  const [selectedDate, setSelectedDate] = useState(
    getLocalDate(new Date())
  );

  const dates = Array.from({ length: 5 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() + index);

    return {
      value: getLocalDate(date),
      day: date.toLocaleDateString("en-US", {
        weekday: "short"
      }),
      number: date.getDate(),
      month: date.toLocaleDateString("en-US", {
        month: "short"
      })
    };
  });

  const handleShowtimeClick = (theatre, show) => {
    if (!movie) {
      window.alert("Please select a movie first.");
      navigate("/movies");
      return;
    }

    navigate(`/seats/${movieId}/${theatre.id}`, {
      state: {
        movie,
        movieId: movie.id,
        movieTitle: movie.title,
        theatre,
        theatreId: theatre.id,
        theatreName: theatre.name,
        showDate: selectedDate,
        showtime: show.time,
        ticketPrice: show.price
      }
    });
  };

  if (!movie) {
    return (
      <main className="theatre-listing-page">
        <div className="theatre-listing-container">
          <div className="theatre-empty-state">
            <FaFilm />
            <h2>Movie Not Found</h2>
            <p>Please select a movie to view available theatres.</p>
            <button
              type="button"
              onClick={() => navigate("/movies")}
            >
              Browse Movies
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="theatre-listing-page">
      <div className="theatre-listing-container">
        <div className="theatre-page-heading">
          <div>
            <span className="theatre-eyebrow">
              BOOK YOUR EXPERIENCE
            </span>
            <h1>Select Theatre</h1>
            <p>
              Choose your preferred cinema and showtime.
            </p>
          </div>
        </div>

        <section className="selected-movie-card">
          <div className="selected-movie-poster">
            {movie.poster ? (
              <img src={movie.poster} alt={movie.title} />
            ) : (
              <FaFilm />
            )}
          </div>

          <div className="selected-movie-info">
            <span>NOW BOOKING</span>
            <h2>{movie.title}</h2>
            <p>
              {movie.language || "Telugu"} ·{" "}
              {movie.duration || "Movie"}
            </p>
          </div>
        </section>

        <section className="theatre-date-section">
          <div className="theatre-section-heading">
            <FaCalendarAlt />
            <h2>Select Date</h2>
          </div>

          <div className="theatre-date-list">
            {dates.map((date) => (
              <button
                type="button"
                key={date.value}
                className={`theatre-date-card ${
                  selectedDate === date.value ? "active" : ""
                }`}
                onClick={() => setSelectedDate(date.value)}
              >
                <span>{date.day}</span>
                <strong>{date.number}</strong>
                <span>{date.month}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="theatre-results-section">
          <div className="theatre-results-heading">
            <div>
              <h2>Available Theatres</h2>
              <p>
                {theatres.length} cinemas available for your movie
              </p>
            </div>
          </div>

          <div className="theatre-list">
            {theatres.map((theatre) => (
              <article
                className="theatre-card"
                key={theatre.id}
              >
                <div className="theatre-card-top">
                  <div className="theatre-icon">
                    <FaFilm />
                  </div>

                  <div className="theatre-details">
                    <h3>{theatre.name}</h3>

                    <p className="theatre-location">
                      <FaMapMarkerAlt />
                      {theatre.location}
                    </p>

                    <p className="theatre-address">
                      {theatre.address}
                    </p>

                    <div className="theatre-facilities">
                      {theatre.facilities.map((facility) => (
                        <span key={facility}>
                          {facility}
                        </span>
                      ))}
                    </div>

                    <div className="theatre-formats">
                      {theatre.formats.map((format) => (
                        <span key={format}>
                          {format}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="theatre-card-arrow">
                    <FaChevronRight />
                  </div>
                </div>

                <div className="theatre-showtimes">
                  <div className="showtime-heading">
                    <FaClock />
                    <h4>Available Showtimes</h4>
                  </div>

                  <div className="showtime-list">
                    {theatre.shows.map((show) => (
                      <button
                        type="button"
                        className="showtime-button"
                        key={show.id}
                        onClick={() =>
                          handleShowtimeClick(theatre, show)
                        }
                      >
                        <span>{show.time}</span>
                        <small>From ₹{show.price}</small>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="theatre-card-footer">
                  <span>
                    <FaTicketAlt />
                    Select a showtime to book seats
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
};

export default TheatreListing;
