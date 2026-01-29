import { useState } from "react";
import api from "../utils/api";

export default function Login({ setStep, setPhone }) {
  const [number, setNumber] = useState("");

  const sendOTP = async () => {
    await api.post("/auth/send-otp", { phone: number });
    setPhone(number);
    setStep("otp");
  };

  return (
    <div className="h-screen flex items-center justify-center">
      <div className="space-y-4">
        <input
          className="border p-2"
          placeholder="Mobile Number"
          onChange={(e) => setNumber(e.target.value)}
        />
        <button
          onClick={sendOTP}
          className="bg-blue-600 text-white px-4 py-2"
        >
          Send OTP
        </button>
      </div>
    </div>
  );
}
