import { body } from "express-validator";
import { marked } from "marked";
import { Note } from "../models/Note.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const noteValidation = [
  body("title").trim().notEmpty().withMessage("Title is required."),
  body("content").optional().isString(),
  body("tags").optional().isArray()
];

export const getNotes = asyncHandler(async (req, res) => {
  const query = req.query.search
    ? {
        userId: req.user._id,
        $or: [
          { title: { $regex: req.query.search, $options: "i" } },
          { tags: { $elemMatch: { $regex: req.query.search, $options: "i" } } }
        ]
      }
    : { userId: req.user._id };

  const notes = await Note.find(query).sort({ updatedAt: -1 });

  res.json({
    success: true,
    data: notes
  });
});

export const createNote = asyncHandler(async (req, res) => {
  const note = await Note.create({
    userId: req.user._id,
    title: req.body.title,
    content: req.body.content || "",
    tags: req.body.tags || []
  });

  res.status(201).json({
    success: true,
    message: "Note created.",
    data: note
  });
});

export const updateNote = asyncHandler(async (req, res) => {
  const note = await Note.findOne({ _id: req.params.id, userId: req.user._id });
  if (!note) {
    throw new ApiError(404, "Note not found.");
  }

  Object.assign(note, req.body);
  await note.save();

  res.json({
    success: true,
    message: "Note updated.",
    data: note
  });
});

export const deleteNote = asyncHandler(async (req, res) => {
  const note = await Note.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
  if (!note) {
    throw new ApiError(404, "Note not found.");
  }

  res.json({
    success: true,
    message: "Note deleted."
  });
});

export const previewMarkdown = asyncHandler(async (req, res) => {
  const html = marked.parse(req.body.content || "");
  res.json({
    success: true,
    data: { html }
  });
});
