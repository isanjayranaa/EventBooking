const express = require("express");
const { authMiddleware } = require("../middleware/auth.middleware");
const { createPaymentOrder, verifyPaymentOrder } = require("../controllers/payment.controller");

const paymentRoutes = express.Router();

paymentRoutes.post("/create-order/:bookingId",authMiddleware,createPaymentOrder);
paymentRoutes.post("/verify-payment/:bookingId",authMiddleware,verifyPaymentOrder);

module.exports = paymentRoutes;