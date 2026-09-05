const express = require("express");
const { authMiddleware } = require("../middleware/auth.middleware");
const { requestBookingOtp, verifyBookingOtp, createBooking, myBookings } = require("../controllers/booking.controller");
const bookingRoutes = express.Router();

bookingRoutes.post("/request-otp/:eventId",authMiddleware,requestBookingOtp);
bookingRoutes.post("/verify-otp/:eventId",authMiddleware,verifyBookingOtp);
bookingRoutes.post("/create/:eventId",authMiddleware,createBooking);
bookingRoutes.get("/my-bookings",authMiddleware,myBookings);
// bookingRoutes.get("/my-bookings/:bookingId",authMiddleware,getBookingById);
// bookingRoutes.

module.exports = bookingRoutes;