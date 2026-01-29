import { useState } from "react";
import Login from "./pages/Login";
import OTP from "./pages/OTP";
import Dashboard from "./pages/Dashboard";
import { useAuth } from "./context/AuthContext";

export default function App() {
  const { user } = useAuth();
  const [step, setStep] = useState("login");
  const [phone, setPhone] = useState("");

  if (!user) {
    return step === "login" ? (
      <Login setStep={setStep} setPhone={setPhone} />
    ) : (
      <OTP phone={phone} />
    );
  }

  return <Dashboard />;
}
