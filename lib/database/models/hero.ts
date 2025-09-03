import mongoose from "mongoose";

const HeroSchema = new mongoose.Schema({
headline: String,
subheadline: String,
backgroundUrl: String,
ctaText: String,
ctaHref: String,
updatedAt: { type: Date, default: Date.now }
});
export default mongoose.models.Hero || mongoose.model("Hero", HeroSchema);