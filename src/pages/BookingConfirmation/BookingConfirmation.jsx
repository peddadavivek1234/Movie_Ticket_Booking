import { useEffect, useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import {
  FaCheckCircle,
  FaTicketAlt,
  FaCalendarAlt,
  FaClock,
  FaMapMarkerAlt,
  FaUser,
  FaEnvelope,
  FaPhone,
  FaPrint,
  FaHome,
  FaClipboardList,
  FaFilm
} from "react-icons/fa";

import { movies } from "../../data/movies";
import { useMovieApp } from "../../context/MovieAppContext";
import "./BookingConfirmation.css";

const BookingConfirmation = () => {
  const location = useLocation();
  const booking = location.state;
  const { addBooking } = useMovieApp();

  const [bookingId] = useState(
    () => booking?.bookingId || `MOV${Date.now()}`
  );

  const movie = movies.find(
    (item) => String(item.id) === String(booking?.movieId)
  );

  const ticketPrice = Number(booking?.ticketPrice) || 0;
  const convenienceFee = Number(booking?.convenienceFee) || 0;
  const discount = Number(booking?.discount) || 0;

  const finalAmount =
    Number(booking?.finalAmount) ||
    Math.max(0, ticketPrice + convenienceFee - discount);

  useEffect(() => {
    if (!booking || !booking.selectedSeats?.length || !movie) return;

    addBooking({
      ...booking,
      bookingId,
      finalAmount,
      bookingStatus: "Confirmed",
      confirmedAt: new Date().toISOString()
    });
  }, [bookingId, booking, finalAmount, movie]);

  if (!booking || !booking.selectedSeats?.length || !movie) {
    return <Navigate to="/movies" replace />;
  }

  const handlePrint = () => {
    window.print();
  };

  return (
    <main className="confirmation-page">
      <div className="confirmation-container">
        <section className="confirmation-success">
          <FaCheckCircle className="confirmation-success-icon" />
          <h1>Booking Confirmed!</h1>
          <p>Your movie tickets have been booked successfully.</p>
          <span>Booking ID: {bookingId}</span>
        </section>

        <section className="confirmation-ticket">
          <div className="confirmation-ticket-header">
            <div>
              <p className="confirmation-label">MOVIE TICKET</p>
              <h2>{movie.title}</h2>
            </div>
            <FaTicketAlt className="confirmation-ticket-icon" />
          </div>

          <div className="confirmation-movie-details">
            <img
              src={movie.poster}
              alt={movie.title}
              className="confirmation-poster"
            />

            <div className="confirmation-details">
              <p><FaFilm /> {movie.title}</p>
              <p><FaMapMarkerAlt /> {booking.theatreName}</p>
              <p><FaCalendarAlt /> {booking.showDate}</p>
              <p><FaClock /> {booking.showtime}</p>
              <p>
                <FaTicketAlt /> Seats:{" "}
                {booking.selectedSeats.map((seat) =>
                  typeof seat === "string" ? seat : seat.id
                ).join(", ")}
              </p>
              <p><FaUser /> {booking.totalSeats || booking.selectedSeats.length} Ticket(s)</p>
            </div>
          </div>

          <div className="confirmation-divider"></div>

          <div className="confirmation-customer">
            <h3>Customer Details</h3>
            <p><FaUser /> {booking.customerName || "Guest"}</p>
            <p><FaEnvelope /> {booking.email || "Not provided"}</p>
            <p><FaPhone /> {booking.phone || "Not provided"}</p>
          </div>

          <div className="confirmation-payment">
            <h3>Payment Summary</h3>
            <p>Ticket price <span>₹{ticketPrice}</span></p>
            <p>Convenience fee <span>₹{convenienceFee}</span></p>
            <p>Discount <span>-₹{discount}</span></p>
            <h3>Total Paid <span>₹{finalAmount}</span></h3>
          </div>

          <div className="confirmation-booking-status">
            <span><FaCheckCircle /> Confirmed</span>
            <span>Keep your booking ID for reference</span>
          </div>
        </section>

        <div className="confirmation-actions">
          <button type="button" onClick={handlePrint}>
            <FaPrint /> Print Ticket
          </button>
          <Link to="/my-bookings">
            <FaClipboardList /> My Bookings
          </Link>
          <Link to="/">
            <FaHome /> Back Home
          </Link>
        </div>
      </div>
    </main>
  );
};

export default BookingConfirmation;