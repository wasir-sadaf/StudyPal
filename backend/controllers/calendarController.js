import { body } from "express-validator";
import { Event } from "../models/Event.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const eventValidation = [
  body("title").trim().notEmpty().withMessage("Title is required."),
  body("date").notEmpty().withMessage("Date is required.")
];

export const getEvents = asyncHandler(async (req, res) => {
  const events = await Event.find({ userId: req.user._id }).sort({ date: 1 });
  res.json({ success: true, data: events });
});

export const createEvent = asyncHandler(async (req, res) => {
  const event = await Event.create({ ...req.body, userId: req.user._id });
  res.status(201).json({ success: true, message: "Event created.", data: event });
});

export const updateEvent = asyncHandler(async (req, res) => {
  const event = await Event.findOneAndUpdate({ _id: req.params.id, userId: req.user._id }, req.body, {
    new: true,
    runValidators: true
  });

  if (!event) {
    throw new ApiError(404, "Event not found.");
  }

  res.json({ success: true, message: "Event updated.", data: event });
});

export const deleteEvent = asyncHandler(async (req, res) => {
  const event = await Event.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
  if (!event) {
    throw new ApiError(404, "Event not found.");
  }

  res.json({ success: true, message: "Event deleted." });
});
