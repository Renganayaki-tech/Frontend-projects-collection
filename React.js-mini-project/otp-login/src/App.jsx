import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function App() {
  const [email, setEmail] = useState("");
  const [generatedOTP, setGeneratedOTP] = useState("");
  const [enteredOTP, setEnteredOTP] = useState("");
  const [step, setStep] = useState(1);
  const [message, setMessage] = useState("");

  // Function to generate random 6-digit OTP
  const generateOTP = () => {
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOTP(otp);
    setStep(2);
    setMessage(`OTP sent successfully to ${email} (Mock only)`);
    console.log("Generated OTP (for demo):", otp);
  };

  // Function to verify OTP
  const verifyOTP = () => {
    if (enteredOTP === generatedOTP) {
      setMessage("✅ Login Successful!");
      setStep(3);
    } else {
      setMessage("❌ Invalid OTP! Try again.");
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card shadow p-4" style={{ width: "400px", borderRadius: "20px" }}>
        <h3 className="text-center mb-4 text-primary fw-bold">Email OTP Login</h3>

        {step === 1 && (
          <>
            <div className="mb-3">
              <label className="form-label">Enter your Email</label>
              <input
                type="email"
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="example@gmail.com"
              />
            </div>
            <button
              className="btn btn-primary w-100"
              onClick={generateOTP}
              disabled={!email}
            >
              Send OTP
            </button>
          </>
        )}

        {step === 2 && (
          <>
            <div className="mb-3">
              <label className="form-label">Enter the OTP</label>
              <input
                type="text"
                className="form-control"
                value={enteredOTP}
                onChange={(e) => setEnteredOTP(e.target.value)}
                placeholder="Enter 6-digit OTP"
              />
            </div>
            <button className="btn btn-success w-100" onClick={verifyOTP}>
              Verify OTP
            </button>
            <button
              className="btn btn-link mt-2 text-decoration-none"
              onClick={generateOTP}
            >
              Resend OTP
            </button>
          </>
        )}

        {step === 3 && (
          <div className="text-center">
            <h4 className="text-success">Welcome, {email} 🎉</h4>
            <p>You have successfully logged in using OTP.</p>
          </div>
        )}

        {message && <div className="alert alert-info mt-3 text-center">{message}</div>}
      </div>
    </div>
  );
}
