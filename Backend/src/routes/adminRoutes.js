const express = require("express");

const adminRoutes = express.Router();

const { authMiddleware, adminMiddleware } = require("../middleware/auth.middleware");
const { getDashboardStats } = require("../controllers/admin.controller");



adminRoutes.get("/dashboard",
    authMiddleware,
    adminMiddleware,
    getDashboardStats
);





module.exports = adminRoutes;