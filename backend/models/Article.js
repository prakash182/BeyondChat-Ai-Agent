import mongoose from "mongoose";

const articleSchema = new mongoose.Schema({
  title: String,
  content: String,
  sourceUrl: String,
  references: [String],
  isGenerated: { type: Boolean, default: false },
}, { timestamps: true });

export default mongoose.model("Article", articleSchema);
