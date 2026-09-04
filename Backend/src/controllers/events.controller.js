const { default: mongoose } = require("mongoose");
const eventModel = require("../models/events.model");
const { validateCreateEvent } = require("../middleware/validate.middleware");

const AllEvents = async (req, res) => {
    try {
        const events = await eventModel.find();
        if (events.length == "0") {
            return res.status(200).json({
                success: true,
                message: "No events avilable",
                events
            })
        }
        return res.status(200).json({
            success: true,
            events
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Internal Errors"
        })
    }
}

const oneEventById = async (req, res) => {
    try {
        const { id } = req.params; // extract 'id' from the URL, e.g. /events/:id

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid event id format"
            });
        }

        const objectId = new mongoose.Types.ObjectId(id);

        // Optional: validate the id format (useful for MongoDB ObjectIds)
        if (!objectId) {
            return res.status(400).json({
                success: false,
                message: "Event id is required"
            });
        }

        const event = await eventModel.findById(objectId); // adjust to your DB/ORM

        if (!event) {
            return res.status(404).json({
                success: false,
                message: "Event not found or end"
            });
        }

        res.status(200).json({
            success: true,
            event
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Server error while fetching event"
        });
    }
};

// create event
const createEvent = async (req, res) => {
    const { title, description, date, location, category, totalSeats, availableSeats, imageUrl } = req.body || {};
    const {user} = req

    try {
        validateCreateEvent(req, res);

        const newEvent = await eventModel.create({
            title,
            description,
            date,
            location,
            category,
            totalSeats,
            availableSeats,
            imageUrl,
            createdBy:user._id
        })

        return res.status(201).json({
            success: true,
            message: "Event created successful",
            newEvent
        });

    } catch (error) {
        console.log("err", error)
        res.status(500).json({
            success: false,
            message: "Internal error during Event creation"
        })
    }
}

//update event
const updateEvent = async (req, res) => {
    const { title, description, date, location, category, totalSeats, availableSeats, imageUrl, createdBy } = req.body || {};

    try {
        const { id } = req.params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid event id format"
            });
        }

        const objectId = new mongoose.Types.ObjectId(id);

        // Optional: validate the id format (useful for MongoDB ObjectIds)
        if (!objectId) {
            return res.status(400).json({
                success: false,
                message: "Event id is required"
            });
        }
        const eventExist = await eventModel.findById(objectId)
        if(!eventExist){
            return res.status(400).json({
                success: false,
                message: "Event not found"
            })
        }

        const event = await eventModel.findByIdAndUpdate(objectId, {
            title,
            description,
            date,
            location,
            totalSeats,
            availableSeats,
            imageUrl,
            createdBy
        });

        if (
            title === undefined &&
            description === undefined &&
            date === undefined &&
            location === undefined &&
            totalSeats === undefined &&
            availableSeats === undefined &&
            imageUrl === undefined
        ) {
            return res.status(400).json({
                success: false,
                message: "No changes"
            });
        }

        res.status(200).json({
            success: true,
            message: "Event Updated",
            event
        })

    } catch (error) {
        console.log(error)
        res.status(500).json({
            success: false,
            message: "Internal error"
        })
    }

}

const deleteEvent = async (req,res)=>{
    try {
        const {id} = req.params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid event id format"
            });
        }

        const objectId = new mongoose.Types.ObjectId(id);

        const event = await eventModel.findById(objectId)
        if(!event){
            return res.status(200).json({
                success:false,
                message:"Event Already deleted"
            })
        }

        await eventModel.findByIdAndDelete(objectId);
        res.status(200).json({
            success:true,
            message:"Event deleted"
        })

        

    } catch (error) {
        console.log(error)
        res.status(500).json({
            success:false,
            message:"Internal Error"
        })
    }
}


module.exports = {
    AllEvents,
    oneEventById,
    createEvent,
    updateEvent,
    deleteEvent
}