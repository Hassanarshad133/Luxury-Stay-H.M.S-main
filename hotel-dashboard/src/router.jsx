import React from "react";
import { Routes, Route } from "react-router-dom";

// Layout
import LayoutWrapper from "./components/layout/LayoutWrapper";

// Pages
import Dashboard from "./pages/Dashboard/Dashboard";
import RoomsList from "./pages/Rooms/RoomsList";
import BookingsList from "./pages/Bookings/BookingsList";
import GuestsList from "./pages/Guests/GuestsList";
import StaffList from "./pages/Staff/StaffList";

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
    </Routes>
  );
}
