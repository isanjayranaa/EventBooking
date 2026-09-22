const { default: mongoose } = require("mongoose");
const eventModel = require("../models/events.model");
const { validateCreateEvent } = require("../middleware/validate.middleware");
const cloud = require("../config/cloudinary");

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
    let cloudinaryPublicId = null;
    try {
        const {
            title,
            description,
            date,
            location,
            category,
            totalSeats,
            availableSeats,
            price
        } = req.body || {};

        const user = req.user;

        // Check image uploaded by Multer
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Event image is required"
            });
        }


        const validator = validateCreateEvent(req);

        if (validator) {
            return res.status(400).json({
                success: false,
                message: validator
            });
        }
        const cloudinaryResponse = await new Promise((resolve, reject) => {
            const stream = cloud.uploader.upload_stream(
                {
                    folder: "EventBooking/events",
                    resource_type: "image"
                },
                (error, result) => {
                    if (error) {
                        reject(error);
                    } else {
                        resolve(result);
                    }
                }
            );

            stream.end(req.file.buffer);
        });

        if (!cloudinaryResponse || cloudinaryResponse.error) {
            return res.status(500).json({
                success: false,
                message: cloudinaryResponse?.error?.message || "Image upload failed"
            })
        }
        const public_id = cloudinaryResponse.public_id;
        const url = cloudinaryResponse.secure_url

        cloudinaryPublicId = public_id;

        const event = await eventModel.create({
            title,
            description,
            date,
            location,
            category,
            totalSeats,
            availableSeats,
            price,
            imageUrl: {
                url,
                public_id
            },
            createdBy: user._id
        })


        return res.status(200).json({
            success: true,
            message: "Event created successfully",
            event
        });

    } catch (error) {
        if (cloudinaryPublicId) {
            await cloud.uploader
                .destroy(cloudinaryPublicId)
                .catch((deleteError) => {
                    console.log(
                        "Cloudinary cleanup failed:",
                        deleteError.message
                    );
                });
        }

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


//update event
const updateEvent = async (req, res) => {
    let newCloudinaryPublicId = null;

    try {
        const {
            title,
            description,
            date,
            location,
            category,
            totalSeats,
            availableSeats,
            price,
            removeImage
        } = req.body || {};

        const { id } = req.params;

        // ==============================
        // 1. Validate Event ID
        // ==============================

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid event id format"
            });
        }

        // ==============================
        // 2. Find Existing Event
        // ==============================

        const eventExist = await eventModel.findById(id);

        if (!eventExist) {
            return res.status(404).json({
                success: false,
                message: "Event not found"
            });
        }

        // ==============================
        // 3. Check Remove Image
        // ==============================

        const shouldRemoveImage = removeImage === "true";

        // ==============================
        // 4. Check Field Changes
        // ==============================

        const hasFieldChanges =
            (title !== undefined &&
                title !== eventExist.title) ||

            (description !== undefined &&
                description !== eventExist.description) ||

            (date !== undefined &&
                new Date(date).getTime() !==
                new Date(eventExist.date).getTime()) ||

            (location !== undefined &&
                location !== eventExist.location) ||

            (category !== undefined &&
                category !== eventExist.category) ||

            (totalSeats !== undefined &&
                Number(totalSeats) !==
                Number(eventExist.totalSeats)) ||

            (availableSeats !== undefined &&
                Number(availableSeats) !==
                Number(eventExist.availableSeats)) ||

            (price !== undefined &&
                Number(price) !==
                Number(eventExist.price));

        // ==============================
        // 5. Check Image Changes
        // ==============================

        const hasImageChange =
            !!req.file || shouldRemoveImage;

        // ==============================
        // 6. NO CHANGES
        // ==============================

        if (!hasFieldChanges && !hasImageChange) {
            return res.status(400).json({
                success: false,
                message: "No changes"
            });
        }

        // ==============================
        // 7. Prepare Update Data
        // ==============================

        const updateData = {};

        if (title !== undefined) {
            updateData.title = title;
        }

        if (description !== undefined) {
            updateData.description = description;
        }

        if (date !== undefined) {
            updateData.date = date;
        }

        if (location !== undefined) {
            updateData.location = location;
        }

        if (category !== undefined) {
            updateData.category = category;
        }

        if (totalSeats !== undefined) {
            updateData.totalSeats = totalSeats;
        }

        if (availableSeats !== undefined) {
            updateData.availableSeats = availableSeats;
        }

        if (price !== undefined) {
            updateData.price = price;
        }

        // ==============================
        // 8. New Image Upload
        // ==============================

        if (req.file) {

            const cloudinaryResponse = await new Promise((resolve, reject) => {
                const stream = cloud.uploader.upload_stream(
                    {
                        folder: "EventBooking/events",
                        resource_type: "image"
                    },
                    (error, result) => {
                        if (error) {
                            reject(error);
                        } else {
                            resolve(result);
                        }
                    }
                );

                stream.end(req.file.buffer);
            });

            if (
                !cloudinaryResponse ||
                cloudinaryResponse.error
            ) {
                return res.status(500).json({
                    success: false,
                    message:
                        cloudinaryResponse?.error?.message ||
                        "Image upload failed"
                });
            }

            newCloudinaryPublicId =
                cloudinaryResponse.public_id;

            updateData.imageUrl = {
                url: cloudinaryResponse.secure_url,
                public_id: cloudinaryResponse.public_id
            };

            // Delete local uploaded file
            await fs
                .unlink(req.file.path)
                .catch(() => { });
        }

        // ==============================
        // 9. Remove Existing Image
        // ==============================

        if (
            shouldRemoveImage &&
            !req.file
        ) {

            if (eventExist.imageUrl?.public_id) {

                await cloud.uploader.destroy(
                    eventExist.imageUrl.public_id
                );
            }

            updateData.imageUrl = null;
        }

        // ==============================
        // 10. Update Event
        // ==============================

        const updatedEvent =
            await eventModel.findByIdAndUpdate(
                id,
                updateData,
                {
                    returnDocument: "after",
                    runValidators: true
                }
            );

        // ==============================
        // 11. Delete Old Image
        // ==============================

        if (
            req.file &&
            eventExist.imageUrl?.public_id
        ) {

            await cloud.uploader.destroy(
                eventExist.imageUrl.public_id
            );
        }

        // ==============================
        // 12. Success Response
        // ==============================

        return res.status(200).json({
            success: true,
            message: "Event updated successfully",
            event: updatedEvent
        });

    } catch (error) {

        console.log(
            "UPDATE EVENT ERROR:",
            error
        );

        // ==============================
        // Rollback New Cloudinary Image
        // ==============================

        if (newCloudinaryPublicId) {

            await cloud.uploader
                .destroy(newCloudinaryPublicId)
                .catch(() => { });
        }

        // Delete local file if something failed
        if (req.file?.path) {

            await fs
                .unlink(req.file.path)
                .catch(() => { });
        }

        return res.status(500).json({
            success: false,
            message:
                error.message ||
                "Internal error"
        });
    }
};

const deleteEvent = async (req, res) => {
    try {
        const { id } = req.params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid event id format"
            });
        }

        const objectId = new mongoose.Types.ObjectId(id);

        const event = await eventModel.findById(objectId)
        if (!event) {
            return res.status(200).json({
                success: false,
                message: "Event Already deleted"
            })
        }

        //delete cloudinary image
        if (event.imageUrl?.public_id) {
            await cloud.uploader.destroy(event.imageUrl.public_id)
        }

        await eventModel.findByIdAndDelete(objectId);
        res.status(200).json({
            success: true,
            message: "Event deleted"
        })



    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Internal Error"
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