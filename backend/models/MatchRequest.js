import mongoose from "mongoose";
const matchRequestSchema = new mongoose.Schema({
  ideaId: mongoose.Schema.Types.ObjectId,
  judgeId: mongoose.Schema.Types.ObjectId,
  entrepreneurId: mongoose.Schema.Types.ObjectId,
  status: { type: String, default: "pending" },
  // Add timestamps or other fields if needed
});
export default mongoose.model("MatchRequest", matchRequestSchema);
