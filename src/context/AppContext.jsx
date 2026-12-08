import { createContext, useContext, useEffect, useState } from "react";
const AppContext = createContext();

const readStorage = (key, fallback) => {
  try {
    const savedData = localStorage.getItem(key);
    return savedData ? JSON.parse(savedData) : fallback;
  } catch {
    return fallback;
  }
};

export const AppProvider = ({ children }) => {
  const [profile, setProfile] = useState(() =>
    readStorage("movieUserProfile", {
      name: "",
      email: "",
      phone: "",
      avatar: ""
    })
  );

  const [bookings, setBookings] = useState(() =>
    readStorage("movieBookings", [])
  );

  const [selectedSeats, setSelectedSeats] = useState(() =>
    readStorage("movieSelectedSeats", [])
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
    localStorage.setItem("movieUserProfile", JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem("movieBookings", JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem("movieSelectedSeats", JSON.stringify(selectedSeats));
  }, [selectedSeats]);

  useEffect(() => {
    localStorage.setItem(
      "movieUserNotifications",
      JSON.stringify(notifications)
    );
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem("movieAppTheme", JSON.stringify(theme));
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const addBooking = (booking) => {
    setBookings((previousBookings) => {
      const alreadyExists = previousBookings.some(
        (item) => item.bookingId === booking.bookingId
      );

      return alreadyExists
        ? previousBookings
        : [booking, ...previousBookings];
    });

    setSelectedSeats([]);
  };

  const updateBooking = (bookingId, updates) => {
    setBookings((previousBookings) =>
      previousBookings.map((booking) =>
        booking.bookingId === bookingId
          ? { ...booking, ...updates }
          : booking
      )
    );
  };

  const cancelBooking = (bookingId) => {
    updateBooking(bookingId, {
      bookingStatus: "Cancelled",
      cancelledAt: new Date().toISOString()
    });
  };

  const updateProfile = (updatedProfile) => {
    setProfile((previousProfile) => ({
      ...previousProfile,
      ...updatedProfile
    }));
  };

  const updateNotifications = (updatedNotifications) => {
    setNotifications((previousNotifications) => ({
      ...previousNotifications,
      ...updatedNotifications
    }));
  };

  const value = {
    profile,
    setProfile,
    updateProfile,
    bookings,
    setBookings,
    addBooking,
    updateBooking,
    cancelBooking,
    selectedSeats,
    setSelectedSeats,
    notifications,
    setNotifications,
    updateNotifications,
    theme,
    setTheme
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error("useAppContext must be used inside AppProvider");
  }

  return context;
};
