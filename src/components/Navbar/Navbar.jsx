import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  FaFilm,
  FaSearch,
  FaBars,
  FaTimes,
  FaTicketAlt,
  FaUserCircle
} from "react-icons/fa";
import "./Navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Movies", path: "/movies" },
    { name: "My Bookings", path: "/my-bookings" },
    { name: "Profile", path: "/profile" }
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchValue.trim()) {
      window.location.href = `/movies?search=${encodeURIComponent(searchValue)}`;
    }
  };

  return (
    <header className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <FaFilm />
          <span>Cine<span className="logo-highlight">Book</span></span>
        </Link>

        <nav className={`navbar-links ${menuOpen ? "active" : ""}`}>
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={({ isActive }) =>
                isActive ? "nav-link active-link" : "nav-link"
              }
              onClick={() => setMenuOpen(false)}
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        <div className="navbar-actions">
          <button
            className="search-icon-btn"
            onClick={() => setSearchOpen(!searchOpen)}
            aria-label="Toggle search"
          >
            <FaSearch />
          </button>

          <Link to="/my-bookings" className="ticket-btn">
            <FaTicketAlt />
            <span>Tickets</span>
          </Link>

          <Link to="/profile" className="profile-icon">
            <FaUserCircle />
          </Link>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {searchOpen && (
        <form className="navbar-search" onSubmit={handleSearch}>
          <FaSearch />
          <input
            type="text"
            placeholder="Search movies..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>
      )}
    </header>
  );
};

export default Navbar;
