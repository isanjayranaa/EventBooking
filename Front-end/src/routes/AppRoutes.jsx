import { Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import EventDetails from "../pages/EventDetails";
import MyBookings from "../pages/MyBookings";
import Events from "../pages/Events";
import VerifyBookingOtp from "../pages/VerifyBookingOtp";
import Payment from "../pages/Payment";
import BookingDetails from "../pages/BookingsDetails";
import PaymentProcessing from "../pages/PaymentProcessing";
import PaymentResult from "../pages/PaymentResults";
import AdminDashboard from "../pages/adminDashBoard";
import AdminRoute from "../components/AdminRoutes";
import AdminEvents from "../pages/AdminEvents";
import AdminCreateEvent from "../pages/AdminCreateEvent";
import AdminEditEvent from "../pages/AdminEditEvent";
import AdminBookings from "../pages/AdminBookings";
import VerifyRegisterOtp from "../pages/VerifyRegisterOtp";

const AppRoutes = () => {
  return (
    <Routes>

      {/* Main Layout Routes */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/events" element={<Events />} />
        <Route path="/events/:id" element={<EventDetails />} />
        <Route path="/my-bookings" element={<MyBookings />} />
      </Route>
      <Route path="my-bookings/:bookingId" element={<BookingDetails />}>

      </Route>

      {/* Auth Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/verify-booking-otp/:eventId"
        element={<VerifyBookingOtp />}
      />
      <Route
        path="/payment/:bookingId"
        element={<Payment />}
      />
      <Route
        path="/payment-processing/:bookingId"
        element={<PaymentProcessing />}
      />

      <Route
        path="/payment-success/:bookingId"
        element={<PaymentResult status="SUCCESS" />}
      />

      <Route
        path="/payment-failed/:bookingId"
        element={<PaymentResult status="FAILED" />}
      />

      <Route path="/admin/dashboard" element={
        <AdminRoute>
          <AdminDashboard />
        </AdminRoute>
      } />

      <Route
        path="/admin/events"
        element={
          <AdminRoute>
            <AdminEvents />
          </AdminRoute>
        }
      />
      <Route
        path="/admin/events/create"
        element={
          <AdminRoute>
            <AdminCreateEvent />
          </AdminRoute>
        }
      />

      <Route
        path="/admin/events/update-event/:eventId"
        element={
          <AdminRoute>
            <AdminEditEvent />
          </AdminRoute>
        }
      />

      <Route
        path="/admin/bookings"
        element={
          <AdminRoute>
            <AdminBookings />
          </AdminRoute>
        }
      />

      <Route path="/verify-otp" element={<VerifyRegisterOtp />} />

    </Routes>
  );
};

export default AppRoutes;