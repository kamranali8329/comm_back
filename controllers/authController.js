import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { sendOTP } from "../service/SendMail.js"
// ---------------- Sign Up ----------------
export const signup = async (req, res) => {
  try {
    const { name, email, password , role} = req.body;
    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);

    user = new User({ name, email, password: hashedPassword, role });
    await user.save();

    res.status(201).json({ message: "User created successfully" });
  } catch (err) {
    console.error("Signup Error:", err);
    res.status(500).json({ message: "Something went wrong" });
  }
};

// ---------------- Sign In ----------------
export const signin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found" });
console.log('useruseruser',user)

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });
    res.json({
      message: "Login successful",
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    console.error("Signin Error:", err);
    res.status(500).json({ message: "Something went wrong" });
  }
};




// ---------------- Forgot Password (Generate OTP) ----------------
export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    console.log("📧 Forgot Password Request:", email);

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found" });

    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    user.resetOtp = otp;
    user.resetOtpExpire = Date.now() + 5 * 60 * 1000; // 5 min expiry
    await user.save({ validateBeforeSave: false });

    await sendOTP(user.email, otp);

    res.json({ success: true, message: "OTP sent to your email" });
  } catch (err) {
    console.error("❌ Forgot Password Error:", err.message);
    res.status(500).json({ success: false, message: "Something went wrong" });
  }
};



// ---------------- Generate OTP (Profile Reset Flow) ----------------
export const generateOtp = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found" });

    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    user.resetOtp = otp;
    user.resetOtpExpire = Date.now() + 5 * 60 * 1000; // valid for 5 min
    await user.save({ validateBeforeSave: false });

    console.log("Generated OTP (Profile flow, testing only):", otp);

    res.json({ message: "OTP generated successfully", otp }); // 🚨 remove otp in production
  } catch (err) {
    console.error("Generate OTP Error:", err);
    res.status(500).json({ message: "Something went wrong" });
  }
};

// ---------------- Reset Password ----------------
export const resetPassword = async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found" });

   
    if (!user.resetOtp || user.resetOtp !== String(otp)) {
      return res.status(400).json({ message: "Invalid OTP" });
    }


    if (Date.now() > user.resetOtpExpire) {
      return res.status(400).json({ message: "OTP expired" });
    }

    
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;

    
    user.resetOtp = undefined;
    user.resetOtpExpire = undefined;

    await user.save({ validateBeforeSave: false });

    res.json({ success: true, message: "Password reset successful. Please login again." });
  } catch (err) {
    console.error("❌ Reset Password Error:", err.message);
    res.status(500).json({ success: false, message: "Something went wrong" });
  }
};



// ---------------- Check Mail (Send OTP) ----------------
export const checkmail = async (req, res) => {
  try {
    const { email } = req.body;
    console.log("📩 Checkmail request for:", email);

    if (!email) {
      return res.status(400).json({ success: false, message: "Email is required" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ success: false, message: "Email not found" });
    }

    // ✅ OTP generate
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiry = Date.now() + 5 * 60 * 1000; // 5 min valid

    // ✅ Save in DB
    user.resetOtp = otp;
    user.resetOtpExpire = expiry;
    await user.save({ validateBeforeSave: false });

    // ✅ Send email
    await sendOTP(user.email, otp);

    return res.json({
      success: true,
      message: "OTP sent to your email",
      email: user.email,
      otp,
    });
  } catch (err) {
    console.error("❌ Checkmail Error:", err.message);
    res.status(500).json({ success: false, message: "Something went wrong" });
  }
};
