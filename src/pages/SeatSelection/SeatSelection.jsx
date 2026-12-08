import { useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import {
  FaArrowLeft,
  FaChair,
  FaInfoCircle,
  FaCalendarAlt,
  FaClock
} from "react-icons/fa";

import { movies } from "../../data/movies";
import "./SeatSelection.css";

const seatRows = [
  { name: "A", type: "Premium", price: 250 },
  { name: "B", type: "Premium", price: 250 },
  { name: "C", type: "Premium", price: 250 },
  { name: "D", type: "Regular", price: 180 },
  { name: "E", type: "Regular", price: 180 },
  { name: "F", type: "Regular", price: 180 },
  { name: "G", type: "Regular", price: 180 },
  { name: "H", type: "Regular", price: 180 }
];

const occupiedSeats = [
  "A3", "A7", "B5", "C2", "C8",
  "D4", "E6", "F1", "F9", "G5", "H2"
];

const SeatSelection = () => {
  const { movieId, theatreId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const movie = location.state?.movie || movies.find(
    (item) => String(item.id) === String(movieId)
  );

  const [selectedSeats, setSelectedSeats] = useState([]);

  const theatreName =
    location.state?.theatreName ||
    location.state?.theatre?.name ||
    "PVR Cinemas";

  const showtime =
    location.state?.showtime ||
    location.state?.time ||
    "06:30 PM";

  const showDate =
    location.state?.showDate ||
    location.state?.date ||
    new Date().toISOString().split("T")[0];

  if (!movie) {
    return (
      <main className="seat-selection-page">
        <div className="seat-error-page">
          <h2>Movie Not Found</h2>
          <p>Please select a movie before choosing seats.</p>
          <button
            type="button"
            onClick={() => navigate("/movies")}
          >
            Browse Movies
          </button>
        </div>
      </main>
    );
  }

  const toggleSeat = (seatId, price) => {
    if (occupiedSeats.includes(seatId)) return;

    setSelectedSeats((current) => {
      const alreadySelected = current.some(
        (seat) => seat.id === seatId
      );

      if (alreadySelected) {
        return current.filter((seat) => seat.id !== seatId);
      }

      if (current.length >= 8) {
        window.alert("You can select a maximum of 8 seats.");
        return current;
      }

      return [...current, { id: seatId, price }];
    });
  };

  const ticketPrice = selectedSeats.reduce(
    (total, seat) => total + seat.price,
    0
  );

  const convenienceFee = selectedSeats.length > 0 ? 30 : 0;
  const grandTotal = ticketPrice + convenienceFee;

  const handleContinue = () => {
    if (!selectedSeats.length) {
      window.alert("Please select at least one seat.");
      return;
    }

    navigate("/booking", {
      state: {
        movieId: movie.id,
        theatreId,
        movieTitle: movie.title,
        theatreName,
        showDate,
        showtime,
        selectedSeats,
        totalSeats: selectedSeats.length,
        ticketPrice,
        convenienceFee,
        discount: 0,
        finalAmount: grandTotal,
        grandTotal
      }
    });
  };

  return (
    <main className="seat-selection-page">
      <div className="seat-selection-container">
        <button
          type="button"
          className="seat-back-button"
          onClick={() => navigate(-1)}
        >
          <FaArrowLeft />
          Back
        </button>

        <div className="seat-movie-summary">
          <div className="seat-movie-details">
            <p className="seat-eyebrow">MOVIE TICKET BOOKING</p>
            <h1>{movie.title}</h1>

            <div className="seat-show-details">
              <span>
                <FaChair />
                {theatreName}
              </span>

              <span>
                <FaCalendarAlt />
                {showDate}
              </span>

              <span>
                <FaClock />
                {showtime}
              </span>
            </div>
          </div>

          <div className="seat-summary-count">
            <FaChair />
            <strong>{selectedSeats.length} / 8</strong>
            <span>Seats Selected</span>
          </div>
        </div>

        <section className="seat-layout-card">
          <div className="seat-screen">
            <div className="seat-screen-line"></div>
            <span>SCREEN THIS WAY</span>
          </div>

          <div className="seat-legend">
            <span>
              <i className="seat-legend-available"></i>
              Available
            </span>

            <span>
              <i className="seat-legend-selected"></i>
              Selected
            </span>

            <span>
              <i className="seat-legend-occupied"></i>
              Occupied
            </span>
          </div>

          <div className="seat-grid">
            {seatRows.map((row) => (
              <div className="seat-row" key={row.name}>
                <span className="seat-row-label">{row.name}</span>

                <div className="seat-row-list">
                  {Array.from({ length: 10 }, (_, index) => {
                    const seatId = `${row.name}${index + 1}`;

                    const isOccupied = occupiedSeats.includes(seatId);

                    const isSelected = selectedSeats.some(
                      (seat) => seat.id === seatId
                    );

                    return (
                      <button
                        key={seatId}
                        type="button"
                        className={`seat-button ${
                          row.type === "Premium"
                            ? "premium-seat"
                            : "regular-seat"
                        } ${isOccupied ? "occupied" : ""} ${
                          isSelected ? "selected" : ""
                        }`}
                        disabled={isOccupied}
                        onClick={() => toggleSeat(seatId, row.price)}
                        aria-label={`${seatId}, ${row.type}, ₹${row.price}`}
                        aria-pressed={isSelected}
                      >
                        <FaChair />
                      </button>
                    );
                  })}
                </div>

                <span className="seat-row-price">
                  ₹{row.price}
                </span>
              </div>
            ))}
          </div>

          <div className="seat-type-info">
            <span>
              <i className="premium-seat-dot"></i>
              Premium Seats <strong>₹250</strong>
            </span>

            <span>
              <i className="regular-seat-dot"></i>
              Regular Seats <strong>₹180</strong>
            </span>
          </div>
        </section>

        <aside className="seat-booking-summary">
          <div className="seat-summary-heading">
            <div>
              <p className="seat-eyebrow">YOUR SELECTION</p>
              <h2>Booking Summary</h2>
            </div>

            <span className="seat-summary-icon">
              <FaTicketAltFallback />
            </span>
          </div>

          <div className="seat-selected-info">
            <h3>Selected Seats</h3>

            {selectedSeats.length > 0 ? (
              <div className="seat-selected-list">
                {selectedSeats.map((seat) => (
                  <span key={seat.id}>{seat.id}</span>
                ))}
              </div>
            ) : (
              <p>No seats selected yet</p>
            )}
          </div>

          <div className="seat-price-details">
            <p>
              Tickets
              <span>₹{ticketPrice}</span>
            </p>

            <p>
              Convenience Fee
              <span>₹{convenienceFee}</span>
            </p>

            <h3>
              Total Amount
              <span>₹{grandTotal}</span>
            </h3>
          </div>

          <button
            type="button"
            className="seat-continue-button"
            disabled={!selectedSeats.length}
            onClick={handleContinue}
          >
            Continue to Booking
          </button>

          <p className="seat-summary-note">
            Secure your seats before they are taken.
          </p>
        </aside>

        <p className="seat-note">
          <FaInfoCircle />
          You can select up to 8 seats per booking.
        </p>
      </div>
    </main>
  );
};

const FaTicketAltFallback = () => <FaChair />;

export default SeatSelection;
