const validate = require("validator");

const registerUserValidation = async (req, res) => {
    try {
        const { name, email, password } = req.body || {};

        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            })
        }
        if (name.trim().length > 15) {
            return res.status(400).json({
                success: false,
                message: "Name is too big"
            })
        }

        const trimmedEmail = email.trim().toLowerCase();

        if (!validate.isEmail(trimmedEmail)) {
            return res.status(400).json({
                success: false,
                message: "Enter a valid email"
            })
        }

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: `Internal server error ${error}`
        })
    }
}

const loginUserValidation = async (req, res) => {
    const { email, password } = req.body || {};

    if (!email || !password) {
        return res.status(400).json({
            success: false,
            message: "All fields are reqquired"
        })
    }
}

const validateCreateEvent = async (req, res) => {
    const {
        title,
        description,
        date,
        location,
        category,
        totalSeats,
        availableSeats,
        imageUrl,
        price
    } = req.body || {};

    // 1. Check required fields
    if (
        title === undefined ||
        description === undefined ||
        date === undefined ||
        location === undefined ||
        category === undefined ||
        totalSeats === undefined ||
        availableSeats === undefined ||
        imageUrl === undefined ||
        price === undefined
    ) {
        return res.status(400).json({
            success: false,
            message: "All fields are required"
        });
    }

    // 2. Validate string fields
    if (
        typeof title !== "string" ||
        typeof description !== "string" ||
        typeof location !== "string" ||
        typeof category !== "string" ||
        typeof imageUrl !== "string"
    ) {
        return res.status(400).json({
            success: false,
            message: "Invalid field type"
        });
    }

    // 3. Trim string fields
    const cleanTitle = title.trim();
    const cleanDescription = description.trim();
    const cleanLocation = location.trim();
    const cleanCategory = category.trim();
    const cleanImageUrl = imageUrl.trim();

    // 4. Check empty strings
    if (
        !cleanTitle ||
        !cleanDescription ||
        !cleanLocation ||
        !cleanCategory ||
        !cleanImageUrl
    ) {
        return res.status(400).json({
            success: false,
            message: "Fields cannot be empty"
        });
    }

    // 5. Validate title length
    if (cleanTitle.length < 3 || cleanTitle.length > 100) {
        return res.status(400).json({
            success: false,
            message: "Title must be between 3 and 100 characters"
        });
    }

    // 6. Validate description length
    if (cleanDescription.length < 10 || cleanDescription.length > 1000) {
        return res.status(400).json({
            success: false,
            message: "Description must be between 10 and 1000 characters"
        });
    }

    // 7. Validate seats
    if (
        typeof totalSeats !== "number" ||
        typeof availableSeats !== "number" ||
        !Number.isInteger(totalSeats) ||
        !Number.isInteger(availableSeats)
    ) {
        return res.status(400).json({
            success: false,
            message: "Total seats and available seats must be integers"
        });
    }

    // 8. Total seats
    if (totalSeats <= 0) {
        return res.status(400).json({
            success: false,
            message: "Total seats must be greater than 0"
        });
    }

    // 9. Available seats
    if (availableSeats < 0) {
        return res.status(400).json({
            success: false,
            message: "Available seats cannot be negative"
        });
    }

    // 10. Available seats cannot exceed total seats
    if (availableSeats > totalSeats) {
        return res.status(400).json({
            success: false,
            message: "Available seats cannot be greater than total seats"
        });
    }

    // 11. Validate date
    const eventDate = new Date(date);

    if (Number.isNaN(eventDate.getTime())) {
        return res.status(400).json({
            success: false,
            message: "Invalid event date"
        });
    }

    // 12. Event must be in the future
    if (eventDate <= new Date()) {
        return res.status(400).json({
            success: false,
            message: "Event date must be in the future"
        });
    }

    // 13. Validate image URL

    // price validation
    if (typeof price !== "number" || !Number.isFinite(price)) {
        return res.status(400).json({
            success: false,
            message: "Price must be a valid number"
        });
    }

    if (price < 0) {
        return res.status(400).json({
            success: false,
            message: "Price cannot be negative"
        });
    }


};


const validateCreateBookingEvent = (req, res) => {
    // quantity validation
    const { quantity } = req.body || {};

    if (!quantity) {
        return "Quantity is required"
    }

    if (!Number.isInteger(quantity)) {
        return "Quantity should be Number"
    }
    if (quantity < 1) {
        return "Add atleast 1 quantity"

    }
}
module.exports = {
    registerUserValidation,
    loginUserValidation,
    validateCreateEvent,
    validateCreateBookingEvent
}