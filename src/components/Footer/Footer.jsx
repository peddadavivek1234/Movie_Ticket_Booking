import { Link } from "react-router-dom";
import {
  FaFilm,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt
} from "react-icons/fa";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-about">
          <Link to="/" className="footer-logo">
            <FaFilm />
            Cine<span>Book</span>
          </Link>

          <p>
            Your ultimate destination for discovering movies,
            booking cinema tickets, and enjoying unforgettable
            entertainment experiences.
          </p>

          <div className="footer-socials">
            <a href="https://facebook.com" aria-label="Facebook"><FaFacebookF /></a>
            <a href="https://instagram.com" aria-label="Instagram"><FaInstagram /></a>
            <a href="https://twitter.com" aria-label="Twitter"><FaTwitter /></a>
            <a href="https://youtube.com" aria-label="YouTube"><FaYoutube /></a>
          </div>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/movies">Movies</Link>
          <Link to="/my-bookings">My Bookings</Link>
          <Link to="/profile">My Profile</Link>
        </div>

        <div className="footer-links">
          <h3>Categories</h3>
          <Link to="/movies?genre=Action">Action</Link>
          <Link to="/movies?genre=Comedy">Comedy</Link>
          <Link to="/movies?genre=Drama">Drama</Link>
          <Link to="/movies?genre=Thriller">Thriller</Link>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p><FaEnvelope /> support@cinebook.com</p>
          <p><FaPhoneAlt /> +91 98765 43210</p>
          <p><FaMapMarkerAlt /> India</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} CineBook. All Rights Reserved.</p>
        <p>Made with ❤️ for movie lovers.</p>
      </div>
    </footer>
  );
};

export default Footer;
