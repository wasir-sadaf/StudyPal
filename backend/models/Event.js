import mongoose from "mongoose";

const eventSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },
    title: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      default: ""
    },
    date: {
      type: Date,
      required: true
    },
    endDate: {
      type: Date
    },
    category: {
      type: String,
      default: "study"
    }
  },
  { timestamps: true }
);

export const Event = mongoose.model("Event", eventSchema);
