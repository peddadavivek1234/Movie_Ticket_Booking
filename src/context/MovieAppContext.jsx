import { createContext, useContext, useEffect, useState } from "react";

const MovieAppContext = createContext(null);

const readStorage = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key);

    if (saved === null) return fallback;

    try {
      return JSON.parse(saved);
    } catch {
      return saved;
    }
  } catch {
    return fallback;
  }
};

export const MovieAppProvider = ({ children }) => {
  const [bookings, setBookings] = useState(() =>
    readStorage("movieBookings", [])
  );

  const [profile, setProfile] = useState(() =>
    readStorage("movieUserProfile", {
      name: "",
      email: "",
      phone: "",
      avatar: ""
    })
  );

  const [notifications, setNotifications] = useState(() =>
    readStorage("movieUserNotifications", {
      email: true,
      sms: true,
      offers: false
    })
  );

  const [theme, setTheme] = useState(() =>
    readStorage("movieAppTheme", "dark")
  );

  useEffect(() => {
    localStorage.setItem("movieBookings", JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem("movieUserProfile", JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem(
      "movieUserNotifications",
      JSON.stringify(notifications)
    );
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem("movieAppTheme", JSON.stringify(theme));
  }, [theme]);

  const addBooking = (booking) => {
    setBookings((current) => {
      const exists = current.some(
        (item) => item.bookingId === booking.bookingId
      );

      return exists ? current : [booking, ...current];
    });
  };

  const updateBooking = (bookingId, updates) => {
    setBookings((current) =>
      current.map((booking) =>
        booking.bookingId === bookingId
          ? { ...booking, ...updates }
          : booking
      )
    );
  };

  const updateProfile = (updates) => {
    setProfile((current) => ({
      ...current,
      ...updates
    }));
  };

  const updateNotifications = (updates) => {
    setNotifications((current) => ({
      ...current,
      ...updates
    }));
  };

  return (
    <MovieAppContext.Provider
      value={{
        bookings,
        setBookings,
        addBooking,
        updateBooking,
        profile,
        setProfile,
        updateProfile,
        notifications,
        setNotifications,
        updateNotifications,
        theme,
        setTheme
      }}
    >
      {children}
    </MovieAppContext.Provider>
  );
};

export const useMovieApp = () => {
  const context = useContext(MovieAppContext);

  if (!context) {
    throw new Error("useMovieApp must be used inside MovieAppProvider");
  }

  return context;
};
