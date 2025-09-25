import mongoose from "mongoose";

const categorySchema = new mongoose.Schema({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  description: { type: String },
  images: [{ type: String }], // ✅ multiple images array
  bannerImage: { type: String }, // ✅ single banner image optional
});

const Category = mongoose.model("category", categorySchema);

export default Category;
