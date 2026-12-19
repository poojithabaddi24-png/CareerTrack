
const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    company: {
      type: String,
      required: true,
      trim: true
    },
    role: {
      type: String,
      required: true,
      trim: true
    },
    type: {
      type: String,
      enum: ["Internship", "Full-time", "Part-time"],
      required: true
    },
    status: {
      type: String,
      enum: ["Applied", "Shortlisted", "Interview", "Selected", "Rejected"],
      default: "Applied"
    },
    appliedDate: {
      type: Date,
      default: Date.now
    },
    deadline: {
      type: Date
    },
    jobUrl: {
      type: String
    },
    description: {
      type: String
    },
    notes: {
      type: String
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Application", applicationSchema);
