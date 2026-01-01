import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, default: "" },
  icon: { type: String, default: "🔒" },
  highlights: [{ type: String }],
  image: { type: String, default: null },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Service", serviceSchema);
