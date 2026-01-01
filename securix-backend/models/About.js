import mongoose from "mongoose";

const aboutSchema = new mongoose.Schema({
  mainContent: { type: String, default: "" },
  mission: { type: String, default: "" },
  vision: { type: String, default: "" },
  updatedAt: { type: Date, default: Date.now }
});

export default mongoose.model("About", aboutSchema);
