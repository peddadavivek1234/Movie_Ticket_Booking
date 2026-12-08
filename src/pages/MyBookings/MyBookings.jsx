import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaTicketAlt,
  FaCalendarAlt,
  FaClock,
  FaMapMarkerAlt,
  FaChevronDown,
  FaChevronUp,
  FaTimesCircle,
  FaFilm
} from "react-icons/fa";

import { movies } from "../../data/movies";
import { useMovieApp } from "../../context/MovieAppContext";
import "./MyBookings.css";

const MyBookings = () => {
  const { bookings, updateBooking } = useMovieApp();
  const [activeFilter, setActiveFilter] = useState("All");
  const [expandedBooking, setExpandedBooking] = useState(null);

  const filters = ["All", "Confirmed", "Cancelled"];

  const filteredBookings = bookings.filter((booking) => {
    if (activeFilter === "All") return true;
    return booking.bookingStatus === activeFilter;
  });

  const getMovie = (movieId) =>
    movies.find((movie) => String(movie.id) === String(movieId));

  const handleCancel = (bookingId) => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmed) return;

    updateBooking(bookingId, {
      bookingStatus: "Cancelled",
      cancelledAt: new Date().toISOString()
    });
  };

  const toggleDetails = (bookingId) => {
    setExpandedBooking((current) =>
      current === bookingId ? null : bookingId
    );
  };

  return (
    <main className="my-bookings-page">
      <div className="my-bookings-container">
        <div className="my-bookings-heading">
          <div>
            <p className="my-bookings-eyebrow">YOUR TICKETS</p>
            <h1>My Bookings</h1>
            <p>View and manage your movie ticket bookings.</p>
          </div>

          <Link to="/movies" className="my-bookings-browse">
            <FaFilm /> Browse Movies
          </Link>
        </div>

        <div className="my-bookings-filters">
          {filters.map((filter) => (
            <button
              type="button"
              key={filter}
              className={activeFilter === filter ? "active" : ""}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
              {filter === "All" && <span>{bookings.length}</span>}
            </button>
          ))}
        </div>

        {filteredBookings.length === 0 ? (
          <section className="my-bookings-empty">
            <FaTicketAlt />
            <h2>No {activeFilter === "All" ? "" : activeFilter.toLowerCase()} bookings found</h2>
            <p>Your movie tickets will appear here after you complete a booking.</p>
            <Link to="/movies">Explore Movies</Link>
          </section>
        ) : (
          <div className="my-bookings-list">
            {filteredBookings.map((booking) => {
              const movie = getMovie(booking.movieId);
              const isExpanded = expandedBooking === booking.bookingId;
              const isCancelled = booking.bookingStatus === "Cancelled";

              const seatNames = (booking.selectedSeats || []).map((seat) =>
                typeof seat === "string" ? seat : seat.id
              );

              return (
                <article className="my-booking-card" key={booking.bookingId}>
                  <div className="my-booking-main">
                    <img
                      src={movie?.poster || ""}
                      alt={booking.movieTitle || movie?.title || "Movie poster"}
                      className="my-booking-poster"
                    />

                    <div className="my-booking-info">
                      <div className="my-booking-title-row">
                        <h2>{booking.movieTitle || movie?.title || "Movie"}</h2>
                        <span className={`my-booking-status ${isCancelled ? "cancelled" : "confirmed"}`}>
                          {booking.bookingStatus || "Confirmed"}
                        </span>
                      </div>

                      <p><FaMapMarkerAlt /> {booking.theatreName || "Cinema"}</p>
                      <p><FaCalendarAlt /> {booking.showDate || "Date not available"}</p>
                      <p><FaClock /> {booking.showtime || "Time not available"}</p>
                      <p><FaTicketAlt /> {seatNames.join(", ") || "Seats not available"}</p>

                      <div className="my-booking-bottom">
                        <strong>₹{Number(booking.finalAmount) || 0}</strong>
                        <span>Booking ID: {booking.bookingId}</span>
                      </div>
                    </div>
                  </div>

                  <div className="my-booking-actions">
                    <button
                      type="button"
                      onClick={() => toggleDetails(booking.bookingId)}
                    >
                      {isExpanded ? "Hide Details" : "View Details"}
                      {isExpanded ? <FaChevronUp /> : <FaChevronDown />}
                    </button>

                    {!isCancelled && (
                      <button
                        type="button"
                        className="my-booking-cancel"
                        onClick={() => handleCancel(booking.bookingId)}
                      >
                        <FaTimesCircle /> Cancel Booking
                      </button>
                    )}
                  </div>

                  {isExpanded && (
                    <div className="my-booking-expanded">
                      <h3>Booking Details</h3>
                      <p>Customer: {booking.customerName || "Guest"}</p>
                      <p>Email: {booking.email || "Not provided"}</p>
                      <p>Phone: {booking.phone || "Not provided"}</p>
                      <p>Tickets: {booking.totalSeats || seatNames.length}</p>
                      <p>Ticket price: ₹{Number(booking.ticketPrice) || 0}</p>
                      <p>Convenience fee: ₹{Number(booking.convenienceFee) || 0}</p>
                      <p>Discount: ₹{Number(booking.discount) || 0}</p>
                      <p>Total amount: ₹{Number(booking.finalAmount) || 0}</p>
                      <p>Status: {booking.bookingStatus || "Confirmed"}</p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
};

export default MyBookings;