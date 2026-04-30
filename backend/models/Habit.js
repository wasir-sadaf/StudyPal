import mongoose from "mongoose";

const habitSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },
    date: {
      type: Date,
      required: true,
      default: Date.now
    },
    waterIntake: {
      type: Number,
      default: 0
    },
    sleepHours: {
      type: Number,
      default: 0
    },
    studyHours: {
      type: Number,
      default: 0
    },
    workout: {
      type: Boolean,
      default: false
    },
    streak: {
      type: Number,
      default: 0
    }
  },
  { timestamps: true }
);

habitSchema.index({ userId: 1, date: 1 }, { unique: true });

export const Habit = mongoose.model("Habit", habitSchema);
