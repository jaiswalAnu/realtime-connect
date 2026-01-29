import User from "../models/User.model.js";
import jwt from "jsonwebtoken";
import { generateOTP } from "../config/otp.js";

export const sendOTP = async (req, res) => {
  const { phone } = req.body;

  const otp = generateOTP();

  let user = await User.findOne({ phone });
  if (!user) user = await User.create({ phone, otp });
  else {
    user.otp = otp;
    await user.save();
  }

  console.log("OTP:", otp); // SMS provider later

  res.json({ message: "OTP sent" });
};

export const verifyOTP = async (req, res) => {
  const { phone, otp } = req.body;

  const user = await User.findOne({ phone, otp });
  if (!user) return res.status(400).json({ error: "Invalid OTP" });

  const token = jwt.sign(
    { id: user._id, phone },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

  user.otp = null;
  await user.save();

  res.json({ token });
};
