import mongoose from "mongoose";

const projectSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, default: "" },
  client: { type: String, default: "" },
  category: { type: String, default: "" },
  image: { type: String, default: null },
  results: [{ type: String }],
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Project", projectSchema);
