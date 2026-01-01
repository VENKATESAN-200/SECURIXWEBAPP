import mongoose from "mongoose";

const eventSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, default: "" },
  date: { type: Date, default: null },
  time: { type: String, default: "" },
  location: { type: String, default: "" },
  image: { type: String, default: null },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Event", eventSchema);
