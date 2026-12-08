import { useRef, useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaCamera,
  FaBell,
  FaPalette,
  FaLock,
  FaTicketAlt,
  FaSignOutAlt,
  FaSave,
  FaCheckCircle,
  FaMoon,
  FaSun,
  FaDesktop
} from "react-icons/fa";

import { useMovieApp } from "../../context/MovieAppContext";
import "./Profile.css";

const Profile = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const {
    profile,
    updateProfile,
    notifications,
    updateNotifications,
    theme,
    setTheme
  } = useMovieApp();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    avatar: "",
    ...profile
  });

  const [message, setMessage] = useState("");

  useEffect(() => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      avatar: "",
      ...profile
    });
  }, [profile]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value
    }));

    setMessage("");
  };

  const handleSaveProfile = (event) => {
    event.preventDefault();

    if (!formData.name.trim()) {
      setMessage("Please enter your full name.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(formData.email)) {
      setMessage("Please enter a valid email address.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      setMessage("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    updateProfile(formData);
    setMessage("Profile updated successfully.");
  };

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setMessage("Please select a valid image file.");
      event.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setMessage("Image size must be less than 2 MB.");
      event.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      const avatar = reader.result;

      setFormData((current) => ({
        ...current,
        avatar
      }));

      updateProfile({ avatar });
      setMessage("Profile photo updated successfully.");
    };

    reader.readAsDataURL(file);
    event.target.value = "";
  };

  const handleNotificationChange = (event) => {
    const { name, checked } = event.target;

    updateNotifications({
      [name]: checked
    });
  };

  const handleLogout = () => {
    const confirmed = window.confirm("Are you sure you want to log out?");

    if (confirmed) {
      navigate("/");
    }
  };

  const initials = formData.name
    ? formData.name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0].toUpperCase())
        .join("")
    : "U";

  const themeOptions = [
    { value: "dark", label: "Dark Mode", icon: <FaMoon /> },
    { value: "light", label: "Light Mode", icon: <FaSun /> },
    { value: "system", label: "System Default", icon: <FaDesktop /> }
  ];

  return (
    <main
      className={`profile-page ${
        theme === "light" ? "theme-light" : ""
      } ${theme === "system" ? "theme-system" : ""}`}
    >
      <header className="profile-header">
        <div className="profile-header-content">
          <p className="profile-header-label">ACCOUNT SETTINGS</p>
          <h1>My Profile</h1>
          <p>Manage your personal information and preferences.</p>
        </div>
      </header>

      <div className="profile-container">
        <aside className="profile-sidebar">
          <div className="profile-avatar-section">
            <div className="profile-avatar">
              {formData.avatar ? (
                <img src={formData.avatar} alt="Profile" />
              ) : (
                <span>{initials}</span>
              )}
            </div>

            <button
              type="button"
              className="profile-upload-btn"
              onClick={() => fileInputRef.current?.click()}
            >
              <FaCamera />
              Change Photo
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              hidden
            />

            <h2>{formData.name || "Movie Lover"}</h2>
            <p>{formData.email || "Add your email address"}</p>
          </div>

          <nav className="profile-sidebar-menu">
            <a href="#personal-information">
              <FaUser />
              Personal Information
            </a>

            <a href="#notifications">
              <FaBell />
              Notifications
            </a>

            <a href="#appearance">
              <FaPalette />
              Appearance
            </a>

            <Link to="/my-bookings">
              <FaTicketAlt />
              My Bookings
            </Link>

            <a href="#account-settings">
              <FaLock />
              Account Settings
            </a>
          </nav>

          <button
            type="button"
            className="profile-logout-btn"
            onClick={handleLogout}
          >
            <FaSignOutAlt />
            Log Out
          </button>
        </aside>

        <div className="profile-main-content">
          <section className="profile-card" id="personal-information">
            <div className="profile-card-heading">
              <div>
                <h2>Personal Information</h2>
                <p>Update your name and contact details.</p>
              </div>
              <FaUser />
            </div>

            <form onSubmit={handleSaveProfile}>
              <div className="profile-form-grid">
                <div className="profile-form-group">
                  <label htmlFor="profile-name">Full Name</label>
                  <div className="profile-input-wrapper">
                    <FaUser />
                    <input
                      id="profile-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                    />
                  </div>
                </div>

                <div className="profile-form-group">
                  <label htmlFor="profile-email">Email Address</label>
                  <div className="profile-input-wrapper">
                    <FaEnvelope />
                    <input
                      id="profile-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                    />
                  </div>
                </div>

                <div className="profile-form-group">
                  <label htmlFor="profile-phone">Mobile Number</label>
                  <div className="profile-input-wrapper">
                    <FaPhone />
                    <input
                      id="profile-phone"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="10-digit mobile number"
                      maxLength={10}
                    />
                  </div>
                </div>
              </div>

              {message && (
                <p
                  className={`profile-message ${
                    message.includes("successfully") ? "success" : "error"
                  }`}
                >
                  {message.includes("successfully") && <FaCheckCircle />}
                  {message}
                </p>
              )}

              <button type="submit" className="profile-save-btn">
                <FaSave />
                Save Changes
              </button>
            </form>
          </section>

          <section className="profile-card" id="notifications">
            <div className="profile-card-heading">
              <div>
                <h2>Notification Preferences</h2>
                <p>Choose which updates you want to receive.</p>
              </div>
              <FaBell />
            </div>

            <div className="profile-setting-row">
              <div>
                <h3>Email Notifications</h3>
                <p>Booking confirmations and ticket updates by email.</p>
              </div>

              <label className="profile-switch">
                <input
                  type="checkbox"
                  name="email"
                  checked={notifications.email}
                  onChange={handleNotificationChange}
                />
                <span className="profile-switch-slider"></span>
              </label>
            </div>

            <div className="profile-setting-row">
              <div>
                <h3>SMS Notifications</h3>
                <p>Important booking updates on your mobile.</p>
              </div>

              <label className="profile-switch">
                <input
                  type="checkbox"
                  name="sms"
                  checked={notifications.sms}
                  onChange={handleNotificationChange}
                />
                <span className="profile-switch-slider"></span>
              </label>
            </div>

            <div className="profile-setting-row">
              <div>
                <h3>Offers and Promotions</h3>
                <p>Receive updates about movie offers and discounts.</p>
              </div>

              <label className="profile-switch">
                <input
                  type="checkbox"
                  name="offers"
                  checked={notifications.offers}
                  onChange={handleNotificationChange}
                />
                <span className="profile-switch-slider"></span>
              </label>
            </div>
          </section>

          <section className="profile-card" id="appearance">
            <div className="profile-card-heading">
              <div>
                <h2>Appearance</h2>
                <p>Choose how the application looks.</p>
              </div>
              <FaPalette />
            </div>

            <div className="profile-theme-options">
              {themeOptions.map((option) => (
                <button
                  type="button"
                  key={option.value}
                  className={`profile-theme-option ${
                    theme === option.value ? "selected" : ""
                  }`}
                  onClick={() => setTheme(option.value)}
                >
                  <span className="profile-theme-icon">{option.icon}</span>
                  <span>{option.label}</span>
                  {theme === option.value && (
                    <span className="profile-theme-selected">
                      <FaCheckCircle />
                      Selected
                    </span>
                  )}
                </button>
              ))}
            </div>
          </section>

          <section className="profile-card" id="account-settings">
            <div className="profile-card-heading">
              <div>
                <h2>Account Settings</h2>
                <p>Manage your account options.</p>
              </div>
              <FaLock />
            </div>

            <div className="profile-account-row">
              <div>
                <h3>Booking History</h3>
                <p>View your previous and current movie bookings.</p>
              </div>
              <Link to="/my-bookings">View Bookings</Link>
            </div>

            <div className="profile-account-row">
              <div>
                <h3>Account Session</h3>
                <p>Return to the application home page.</p>
              </div>
              <button
                type="button"
                className="profile-account-logout"
                onClick={handleLogout}
              >
                <FaSignOutAlt />
                Log Out
              </button>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
};

export default Profile;
