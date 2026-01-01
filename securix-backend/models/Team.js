import mongoose from "mongoose";

const teamSchema = new mongoose.Schema({
  name: { type: String, required: true },
  position: { type: String, default: "" },
  bio: { type: String, default: "" },
  image: { type: String, default: null },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Team", teamSchema);
