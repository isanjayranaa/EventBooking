const bookingModel = require("../models/booking.model");
const eventModel = require("../models/events.model");
const paymentModel = require("../models/payment.model");
const userModel = require("../models/user.model");

const getDashboardStats = async (req, res) => {
    try {

        const totalUsers = await userModel.countDocuments();

        const totalEvents = await eventModel.countDocuments();

        const totalBookings = await bookingModel.countDocuments();

        const payments = await paymentModel.find({
            status: "SUCCESS"
        });


        const totalRevenue = payments.reduce(    (total, payment) => total + payment.amount,
            0
        );


        return res.status(200).json({
            success: true,
            stats: {
                totalUsers,
                totalEvents,
                totalBookings,
                totalRevenue
            }

        });

    } catch (error) {
        console.log(
            "Dashboard stats error:",
            error
        );
        return res.status(500).json({

            success: false,
            message: "Failed to fetch dashboard statistics"

        });

    }
};


module.exports = {
    getDashboardStats
};