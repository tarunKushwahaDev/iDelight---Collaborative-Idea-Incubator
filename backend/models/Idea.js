import mongoose from "mongoose";
const ideaSchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: { type: String, required: true },
  problem: { type: String, required: true },
  solution: { type: String, required: true },
  audience: { type: String, required: true },
  budget: { type: Number, required: true },
  author: { type: String, required: true },
  email: { type: String, required: true },
  status: { type: String, default: "Under Review" },
  createdAt: { type: Date, default: Date.now }
});
const Idea = mongoose.model('Idea', ideaSchema);
export default Idea;
