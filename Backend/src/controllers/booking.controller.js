const { default: mongoose } = require("mongoose");
const eventModel = require("../models/events.model");
const otpModel = require("../models/otp.model");
const { sendOtpEmail } = require("../utils/nodemailer");
const { validateCreateBookingEvent } = require("../middleware/validate.middleware");
const bookingModel = require("../models/booking.model");


const generateOtp = () => {
    return Math.floor(Math.random() * 100000 + 100000);
}

const requestBookingOtp = async (req, res) => {

    try {
        const { eventId } = req.params;
        const { quantity } = req.body || {};
        const user = req.user;

        if (!mongoose.Types.ObjectId.isValid(eventId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid event id format"
            });
        }

        if (!quantity) {
            return res.status(400).json({
                success: false,
                message: "Enter seat quantity"
            })
        }

        const objectId = new mongoose.Types.ObjectId(eventId);

        // Optional: validate the id format (useful for MongoDB ObjectIds)
        if (!objectId) {
            return res.status(400).json({
                success: false,
                message: "Event id is required"
            });
        }

        const event = await eventModel.findById(objectId);
        if (!event) {
            return res.status(404).json({
                success: false,
                message: "Event not found"
            })
        }

        if (quantity > event.availableSeats) {
            return res.status(400).json({
                success: false,
                message: "No enough seats available"
            })
        }

        const ifBookingExist = await bookingModel.findOne({ userId: user._id, eventId, status: "CONFIRMED" });
        if (ifBookingExist) {
            return res.status(409).json({
                success: false,
                message: "Event is already booked"
            })
        }

        if (event.availableSeats <= 0) {
            return res.status(400).json({
                success: false,
                message: "No seats available"
            })
        }

        await otpModel.deleteMany({
            email: user.email,
            action: "event_booking"
        })


        const otp = generateOtp();

        await otpModel.create({
            email: user.email,
            otp,
            action: "event_booking"
        });

        // sending OTP
        await sendOtpEmail(user.email, otp, "event_booking");


        res.status(200).json({
            success: true,
            message: "OTP sent to your email"
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Internal error"
        })
    }
}

const verifyBookingOtp = async (req, res) => {
    const { eventId } = req.params

    try {
        const { otp } = req.body || {}
        const user = req.user;

        if (!otp) {
            return res.status(400).json({
                success: false,
                message: "OTP is required"
            })
        }

        const otpExist = await otpModel.findOne({
            email: user.email,
            otp,
            action: "event_booking"
        });


        if (!otpExist) {
            return res.status(404).json({
                success: false,
                message: "Invalid or Expired OTP"
            })
        }


        if (!mongoose.Types.ObjectId.isValid(eventId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid event id format"
            });
        }

        const objectId = new mongoose.Types.ObjectId(eventId);

        // Optional: validate the id format (useful for MongoDB ObjectIds)
        if (!objectId) {
            return res.status(400).json({
                success: false,
                message: "Event id is required"
            });
        }


        //confirmation email but not here use this after payment if online payment
        // const event = await eventModel.findOne(objectId);
        // console.log("event booking",event)

        // await sendBookingEmail(user.email,user.name,event.title)
        await otpModel.deleteOne({
            _id: otpExist._id
        });

        return res.status(200).json({
            success: true,
            message: "OTP verified successfully"
        });


    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Internal error while verifying OTP"
        })
    }
}

const createBooking = async (req, res) => {
    const { eventId } = req.params;
    const user = req.user;
    const { quantity } = req.body || {}

    try {
        const validatError = validateCreateBookingEvent(req, res);
        if (validatError) {
            return res.status(400).json({
                success: false,
                message: validatError
            })
        }
        if (!mongoose.Types.ObjectId.isValid(eventId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid event id format"
            });
        }

        const objectId = new mongoose.Types.ObjectId(eventId);

        // Optional: validate the id format (useful for MongoDB ObjectIds)
        if (!objectId) {
            return res.status(400).json({
                success: false,
                message: "Event id is required"
            });
        }

        //event checking
        const event = await eventModel.findById(objectId);
        if (!event) {
            return res.status(400).json({
                success: false,
                message: "Event not found"
            })
        }

        // quantity checking
        if (quantity > event.availableSeats) {
            return res.status(400).json({
                success: false,
                message: "No enough seats available"
            })
        }

        const booking = await bookingModel.create({
            userId: user._id,
            eventId,
            quantity,
            status: "PENDING"
        })

        res.status(200).json({
            success: true,
            message: "Booking created, Proceded to payment",
            booking
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Internal error while Booking"
        })

    }
}

const myBookings = async (req, res) => {
    try {
        const user = req.user;

        const bookings = await bookingModel
            .find({ userId: user._id })
            .populate("eventId",
                "title date location imageUrl price category"
            )
            .sort({
                createdAt: -1
            });


        res.status(200).json({
            success: true,
            message: bookings.length ? "Your bookings" : "You have no bookings",
            bookings
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error while fetching bookings"
        })
    }
}

const bookingById = async (req, res) => {
    try {
        const { bookingId } = req.params;
        const user = req.user;
        console.log("id", bookingId)

        if (!mongoose.Types.ObjectId.isValid(bookingId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid booking ID"
            });
        }

        const objectId = new mongoose.Types.ObjectId(bookingId);

        // Optional: validate the id format (useful for MongoDB ObjectIds)
        if (!objectId) {
            return res.status(400).json({
                success: false,
                message: "booking id is required"
            });
        }

        const booking = await bookingModel
            .findOne({
                _id: objectId,
                userId: user._id
            })
            .populate(
                "eventId",
                "title date location imageUrl price"
            )

        if (!booking) {
            return res.status(404).json({
                success: false,
                message: "Booking not found"
            });
        }

        res
            .status(200)
            .json({
                success: true,
                booking
            })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal error"
        })

    }
}



// Admin ke liye 
const adminBookings = async (req, res) => {
    try {
        const bookings = await bookingModel
            .find()
            .populate("userId", "name email")
            .populate(
                "eventId",
                "title date location imageUrl price category"
            )
            .sort({
                createdAt: -1
            });

        return res.status(200).json({
            success: true,
            message: bookings.length
                ? "All bookings"
                : "No bookings found",
            bookings
        });

    } catch (error) {
        console.log("ADMIN BOOKINGS ERROR:", error);

        return res.status(500).json({
            success: false,
            message: "Error while fetching all bookings"
        });
    }
};


const cancelBooking = async (req, res) => {
    try {
        const { bookingId } = req.params;

        if (!mongoose.Types.ObjectId.isValid(bookingId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid booking ID"
            });
        }

        const booking = await bookingModel.findById(bookingId);

        if (!booking) {
            return res.status(404).json({
                success: false,
                message: "Booking not found"
            });
        }

        if (booking.status === "CANCELLED") {
            return res.status(400).json({
                success: false,
                message: "Booking is already cancelled"
            });
        }

        // Only confirmed booking has occupied seats
        if (booking.status === "CONFIRMED") {
            await eventModel.findByIdAndUpdate(
                booking.eventId,
                {
                    $inc: {
                        availableSeats: booking.quantity
                    }
                }
            );
        }

        booking.status = "CANCELLED";

        await booking.save();

        return res.status(200).json({
            success: true,
            message: "Booking cancelled successfully",
            booking
        });

    } catch (error) {
        console.log("CANCEL BOOKING ERROR:", error);

        return res.status(500).json({
            success: false,
            message: "Error while cancelling booking"
        });
    }
};

module.exports = {
    requestBookingOtp,
    verifyBookingOtp,
    createBooking,
    myBookings,
    bookingById,
    adminBookings,
    cancelBooking
}