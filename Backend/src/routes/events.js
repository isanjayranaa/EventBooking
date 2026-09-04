const express = require("express");
const {authMiddleware, adminMiddleware} = require("../middleware/auth.middleware");
const { AllEvents, oneEventById, createEvent, updateEvent, deleteEvent } = require("../controllers/events.controller");

const eventRouter = express.Router();


// GET all events
eventRouter.get("/",AllEvents)
eventRouter.get("/:id",oneEventById)
eventRouter.post("/create-event",authMiddleware,adminMiddleware,createEvent)
eventRouter.patch("/update-event/:id",authMiddleware,adminMiddleware,updateEvent)
eventRouter.delete("/delete-event/:id",authMiddleware,adminMiddleware,deleteEvent)


module.exports = eventRouter;