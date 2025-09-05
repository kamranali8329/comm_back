import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  resetOtp: { type: String },
  resetOtpExpire: { type: Date },
  role: {
    type: String,
    enum: ["admin", "member"],
    default: "member"
  },
});

export default mongoose.model("User", userSchema);
