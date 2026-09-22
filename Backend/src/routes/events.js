const express = require("express");
const { authMiddleware, adminMiddleware } = require("../middleware/auth.middleware");
const { AllEvents, oneEventById, createEvent, updateEvent, deleteEvent } = require("../controllers/events.controller");
const upload = require("../middleware/upload");

const eventRouter = express.Router();


// GET all events
eventRouter.get("/", AllEvents)
eventRouter.get("/:id", oneEventById)
eventRouter.post("/create-event", authMiddleware, adminMiddleware, (req, res, next) => {
    upload.single("eventImage")(req, res, (error) => {

        if (error) {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }

        next();
    });
}, createEvent)

eventRouter.patch(
    "/update-event/:id",
    authMiddleware, adminMiddleware,
    (req, res, next) => {
        upload.single("eventImage")(req, res, (error) => {

            if (error) {
                return res.status(400).json({
                    success: false,
                    message: error.message
                });
            }

            next();
        });
    },
    updateEvent
);
eventRouter.delete("/delete-event/:id", authMiddleware, adminMiddleware, deleteEvent)


module.exports = eventRouter;