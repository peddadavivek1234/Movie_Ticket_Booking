import { useState } from "react";
import { Link, useLocation, useNavigate, Navigate } from "react-router-dom";
import {
  FaArrowLeft,
  FaTicketAlt,
  FaUser,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaClock,
  FaTag,
  FaCheckCircle
} from "react-icons/fa";

import { movies } from "../../data/movies";
import "./Booking.css";

const promoCodes = {
  MOVIE10: {
    type: "percentage",
    value: 10,
    message: "10% discount applied successfully!"
  },
  FIRST50: {
    type: "flat",
    value: 50,
    message: "₹50 discount applied successfully!"
  },
  TICKET20: {
    type: "percentage",
    value: 20,
    message: "20% discount applied successfully!"
  }
};

const Booking = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const booking = location.state;

  const [customerName, setCustomerName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoMessage, setPromoMessage] = useState("");
  const [promoError, setPromoError] = useState("");
  const [formError, setFormError] = useState("");

  if (!booking || !booking.selectedSeats?.length) {
    return <Navigate to="/movies" replace />;
  }

  const movie = movies.find(
    (item) => String(item.id) === String(booking.movieId)
  );

  if (!movie) {
    return <Navigate to="/movies" replace />;
  }

  const ticketPrice = Number(booking.ticketPrice) || 0;
  const convenienceFee = Number(booking.convenienceFee) || 0;

  const discount = appliedPromo
    ? appliedPromo.type === "percentage"
      ? Math.round(ticketPrice * appliedPromo.value / 100)
      : Math.min(appliedPromo.value, ticketPrice)
    : 0;

  const finalAmount = Math.max(
    0,
    ticketPrice + convenienceFee - discount
  );

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    const promo = promoCodes[code];

    if (!code) {
      setAppliedPromo(null);
      setPromoError("Please enter a promo code.");
      setPromoMessage("");
      return;
    }

    if (!promo) {
      setAppliedPromo(null);
      setPromoError("Invalid promo code. Please try again.");
      setPromoMessage("");
      return;
    }

    setAppliedPromo(promo);
    setPromoError("");
    setPromoMessage(promo.message);
  };

  const handleRemovePromo = () => {
    setAppliedPromo(null);
    setPromoInput("");
    setPromoMessage("");
    setPromoError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!customerName.trim() || !email.trim() || !phone.trim()) {
      setFormError("Please complete all customer details.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormError("Please enter a valid email address.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(phone)) {
      setFormError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    const confirmationData = {
      ...booking,
      customerName: customerName.trim(),
      email: email.trim(),
      phone,
      promoCode: appliedPromo ? promoInput.trim().toUpperCase() : "",
      ticketPrice,
      convenienceFee,
      discount,
      finalAmount,
      bookingDate: new Date().toISOString(),
      bookingId: `MOV${Date.now()}`
    };

    navigate("/booking-confirmation", {
      state: confirmationData
    });
  };

  return (
    <main className="booking-page">
      <section className="booking-header">
        <div className="booking-header-container">
          <Link
            to={`/seats/${booking.movieId}/${booking.theatreId}`}
            className="booking-back-link"
          >
            <FaArrowLeft />
            Back to Seats
          </Link>

          <h1>Complete Your Booking</h1>
          <p>Enter your details and confirm your movie tickets.</p>
        </div>
      </section>

      <section className="booking-container">
        <form className="booking-form" onSubmit={handleSubmit}>
          <div className="booking-customer-card">
            <div className="booking-card-heading">
              <FaUser />
              <h2>Customer Details</h2>
            </div>

            <div className="booking-input-group">
              <label htmlFor="customerName">Full Name</label>
              <div className="booking-input-wrapper">
                <FaUser />
                <input
                  id="customerName"
                  type="text"
                  placeholder="Enter your full name"
                  value={customerName}
                  onChange={(event) => setCustomerName(event.target.value)}
                  required
                />
              </div>
            </div>

            <div className="booking-input-group">
              <label htmlFor="email">Email Address</label>
              <div className="booking-input-wrapper">
                <FaEnvelope />
                <input
                  id="email"
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                />
              </div>
            </div>

            <div className="booking-input-group">
              <label htmlFor="phone">Mobile Number</label>
              <div className="booking-input-wrapper">
                <FaPhone />
                <input
                  id="phone"
                  type="tel"
                  placeholder="10-digit mobile number"
                  maxLength="10"
                  value={phone}
                  onChange={(event) =>
                    setPhone(event.target.value.replace(/\D/g, "").slice(0, 10))
                  }
                  required
                />
              </div>
            </div>

            {formError && (
              <p className="booking-form-error">{formError}</p>
            )}
          </div>

          <div className="booking-promo-card">
            <div className="booking-card-heading">
              <FaTag />
              <h2>Apply Promo Code</h2>
            </div>

            <div className="booking-promo-input">
              <input
                type="text"
                placeholder="Enter promo code"
                value={promoInput}
                onChange={(event) => {
                  setPromoInput(event.target.value);
                  setPromoError("");
                  setPromoMessage("");
                  setAppliedPromo(null);
                }}
                disabled={Boolean(appliedPromo)}
              />

              {appliedPromo ? (
                <button
                  type="button"
                  className="remove-promo-btn"
                  onClick={handleRemovePromo}
                >
                  Remove
                </button>
              ) : (
                <button
                  type="button"
                  className="apply-promo-btn"
                  onClick={handleApplyPromo}
                >
                  Apply
                </button>
              )}
            </div>

            {promoMessage && (
              <p className="promo-success-message">
                <FaCheckCircle />
                {promoMessage}
              </p>
            )}

            {promoError && (
              <p className="promo-error-message">{promoError}</p>
            )}

            <div className="available-promo-codes">
              <p>Available demo codes:</p>
              <span>MOVIE10</span>
              <span>FIRST50</span>
              <span>TICKET20</span>
            </div>
          </div>

          <button type="submit" className="confirm-booking-btn">
            Continue to Confirmation
            <FaTicketAlt />
          </button>
        </form>

        <aside className="booking-summary-card">
          <h2>Booking Summary</h2>

          <div className="booking-movie-summary">
            <img
              src={movie.poster}
              alt={movie.title}
            />

            <div>
              <h3>{movie.title}</h3>
              <p>{movie.genre}</p>
              <span>{movie.language}</span>
            </div>
          </div>

          <div className="booking-theatre-information">
            <div>
              <FaMapMarkerAlt />
              <span>{booking.theatreName}</span>
            </div>

            <div>
              <FaCalendarAlt />
              <span>{booking.showDate}</span>
            </div>

            <div>
              <FaClock />
              <span>{booking.showtime}</span>
            </div>
          </div>

          <div className="booking-selected-seats">
            <span>Selected Seats</span>
            <strong>
              {booking.selectedSeats.map((seat) => seat.id).join(", ")}
            </strong>
          </div>

          <div className="booking-price-details">
            <div>
              <span>Tickets ({booking.selectedSeats.length})</span>
              <strong>₹{ticketPrice}</strong>
            </div>

            <div>
              <span>Convenience Fee</span>
              <strong>₹{convenienceFee}</strong>
            </div>

            {discount > 0 && (
              <div className="booking-discount-row">
                <span>Promo Discount</span>
                <strong>-₹{discount}</strong>
              </div>
            )}
          </div>

          <div className="booking-final-total">
            <span>Total Payable</span>
            <strong>₹{finalAmount}</strong>
          </div>

          <p className="booking-secure-note">
            Please verify your booking details before continuing.
          </p>
        </aside>
      </section>
    </main>
  );
};

export default Booking;
