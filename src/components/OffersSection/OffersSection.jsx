import { FaTicketAlt, FaCreditCard, FaGift } from "react-icons/fa";
import "./OffersSection.css";

const OffersSection = () => {
  const offers = [
    {
      id: 1,
      title: "First Booking Offer",
      description: "Enjoy 20% off on your first movie ticket booking.",
      code: "CINE20",
      icon: <FaTicketAlt />,
      className: "offer-red"
    },
    {
      id: 2,
      title: "Bank Card Offer",
      description: "Get exciting discounts on eligible card payments.",
      code: "BANK10",
      icon: <FaCreditCard />,
      className: "offer-blue"
    },
    {
      id: 3,
      title: "Weekend Special",
      description: "Enjoy special movie deals during the weekend.",
      code: "WEEKEND",
      icon: <FaGift />,
      className: "offer-purple"
    }
  ];

  const copyCode = async (code) => {
    try {
      await navigator.clipboard.writeText(code);
      alert(`${code} copied successfully!`);
    } catch {
      alert("Unable to copy the promo code.");
    }
  };

  return (
    <section className="offers-section">
      <div className="offers-header">
        <p>Exclusive Deals</p>
        <h2>Special Offers & Discounts</h2>
      </div>

      <div className="offers-grid">
        {offers.map((offer) => (
          <div
            key={offer.id}
            className={`offer-card ${offer.className}`}
          >
            <div className="offer-icon">{offer.icon}</div>

            <h3>{offer.title}</h3>

            <p>{offer.description}</p>

            <div className="offer-code">
              <span>{offer.code}</span>

              <button onClick={() => copyCode(offer.code)}>
                Copy Code
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default OffersSection;
