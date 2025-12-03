// src/router/AppRouter.jsx
import React from "react";
import { Routes, Route } from "react-router-dom";

// Layout
import LayoutWrapper from "../components/layout/LayoutWrapper";

// Pages
import Dashboard from "../pages/Dashboard/Dashboard";
import RoomsList from "../pages/Rooms/RoomsList";
import BookingsList from "../pages/Bookings/BookingsList";
import GuestsList from "../pages/Guests/GuestsList";
import StaffList from "../pages/Staff/StaffList";
import Reports from "../pages/Reports/Reports";
import Settings from "../pages/Settings/Settings";

export default function AppRouter() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <LayoutWrapper>
            <Dashboard />
          </LayoutWrapper>
        }
      />

      <Route
        path="/rooms"
        element={
          <LayoutWrapper>
            <RoomsList />
          </LayoutWrapper>
        }
      />

      <Route
        path="/bookings"
        element={
          <LayoutWrapper>
            <BookingsList />
          </LayoutWrapper>
        }
      />

      <Route
        path="/guests"
        element={
          <LayoutWrapper>
            <GuestsList />
          </LayoutWrapper>
        }
      />

      <Route
        path="/staff"
        element={
          <LayoutWrapper>
            <StaffList />
          </LayoutWrapper>
        }
      />

      <Route
        path="/reports"
        element={
          <LayoutWrapper>
            <Reports />
          </LayoutWrapper>
        }
      />

      <Route
        path="/settings"
        element={
          <LayoutWrapper>
            <Settings />
          </LayoutWrapper>
        }
      />
      
      {/* Optional: 404 Not Found page */}
      <Route
        path="*"
        element={
          <LayoutWrapper>
            <h2 style={{ color: "#e6eef8" }}>Page Not Found</h2>
          </LayoutWrapper>
        }
      />
    </Routes>
  );
}
