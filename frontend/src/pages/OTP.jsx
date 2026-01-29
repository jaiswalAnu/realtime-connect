import { useState } from "react";
import api from "../utils/api";
import { useAuth } from "../context/AuthContext";

export default function OTP({ phone }) {
  const [otp, setOtp] = useState("");
  const { login } = useAuth();

  const verifyOTP = async () => {
    const res = await api.post("/auth/verify-otp", { phone, otp });
    login(res.data.token);
  };

  return (
    <div className="h-screen flex items-center justify-center">
      <div className="space-y-4">
        <input
          className="border p-2"
          placeholder="Enter OTP"
          onChange={(e) => setOtp(e.target.value)}
        />
        <button
          onClick={verifyOTP}
          className="bg-green-600 text-white px-4 py-2"
        >
          Verify
        </button>
      </div>
    </div>
  );
}
