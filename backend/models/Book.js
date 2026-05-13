import mongoose from "mongoose";

const bookSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    author: { type: String, required: true, trim: true },
    year: {
      type: Number,
      min: [1000, "Vuosi liian pieni"],
      max: [new Date().getFullYear(), "Vuosi ei voi olla tulevaisuudessa"],
    },
    read: { type: Boolean, default: false },
    // Viittaus User-malliin – kuka lisäsi tämän kirjan
    owner:  { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true }, // lisää automaattisesti createdAt ja updatedAt
);

export default mongoose.model("Book", bookSchema);