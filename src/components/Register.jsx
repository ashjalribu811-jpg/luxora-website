import React, { useState } from "react";
import { Check } from "lucide-react";

const API_URL = "http://localhost:5000/api/auth";

const Register = ({ onSwitchToLogin, onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [otpLoading, setOtpLoading] = useState(false);
  const [verifyLoading, setVerifyLoading] = useState(false);

  const [otp, setOtp] = useState("");

  const [step, setStep] = useState(1); // 1 -> details, 2 -> otp verified, 3 -> password

  const [verified, setVerified] = useState(false);

  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
  });

  // SEND OTP
  const sendOtp = async () => {
    try {
      setOtpLoading(true);

      const res = await fetch(`${API_URL}/send-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: data.email }),
      });

      const result = await res.json();
      if (!res.ok) throw new Error(result.message);

      alert("OTP sent");
    } catch (err) {
      alert(err.message);
    } finally {
      setOtpLoading(false);
    }
  };

  // VERIFY OTP
  const verifyOtp = async () => {
    try {
      setVerifyLoading(true);

      const res = await fetch(`${API_URL}/verify-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: data.email,
          otp,
        }),
      });

      const result = await res.json();
      if (!res.ok) throw new Error(result.message);

      setVerified(true);
      setStep(2);
    } catch (err) {
      alert(err.message);
    } finally {
      setVerifyLoading(false);
    }
  };

  // REGISTER FINAL
  const handleRegister = async (e) => {
    e.preventDefault();

    if (!verified) return alert("Verify email first");

    try {
      setLoading(true);

      const res = await fetch(`${API_URL}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json();
      if (!res.ok) throw new Error(result.message);

      localStorage.setItem("user", JSON.stringify(result));
      window.dispatchEvent(new Event("authChange"));
      onSuccess?.("Account created");
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">

      <h2 className="text-2xl text-white text-center font-serif">
        Create Account
      </h2>

      {/* STEP 1 */}
      {step === 1 && (
        <>
          <input
            placeholder="Name"
            value={data.name}
            onChange={(e) =>
              setData({ ...data, name: e.target.value })
            }
            className="w-full h-12 px-4 rounded-xl bg-white/5 border border-white/10 text-white"
          />

          <input
            placeholder="Email"
            value={data.email}
            onChange={(e) =>
              setData({ ...data, email: e.target.value })
            }
            className="w-full h-12 px-4 rounded-xl bg-white/5 border border-white/10 text-white"
          />

          <button
            type="button"
            onClick={sendOtp}
            className="w-full h-12 rounded-full border border-white/10 text-white"
          >
            {otpLoading ? "Sending OTP..." : "Send OTP"}
          </button>

          <input
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            className="w-full h-12 px-4 rounded-xl bg-white/5 border border-white/10 text-white"
          />

          <button
            type="button"
            onClick={verifyOtp}
            className="w-full h-12 rounded-full bg-[#D4AF37] text-black"
          >
            {verifyLoading ? "Verifying..." : "Verify OTP"}
          </button>
        </>
      )}

      {/* STEP 2 */}
      {step === 2 && (
        <>
          <div className="text-center text-white">
            <Check className="mx-auto text-green-400 mb-2" />
            Email Verified
          </div>

          <button
            onClick={() => setStep(3)}
            className="w-full h-12 rounded-full bg-[#D4AF37] text-black"
          >
            Continue
          </button>
        </>
      )}

      {/* STEP 3 */}
      {step === 3 && (
        <form onSubmit={handleRegister} className="space-y-4">

          <input
            type="password"
            placeholder="Password"
            value={data.password}
            onChange={(e) =>
              setData({ ...data, password: e.target.value })
            }
            className="w-full h-12 px-4 rounded-xl bg-white/5 border border-white/10 text-white"
          />

          <button className="w-full h-12 rounded-full bg-[#D4AF37] text-black">
            {loading ? "Creating..." : "Create Account"}
          </button>

        </form>
      )}

      <p className="text-center text-white/50 text-sm">
        Already have an account?
        <button
          className="text-[#D4AF37] ml-2"
          onClick={onSwitchToLogin}
        >
          Sign In
        </button>
      </p>

    </div>
  );
};

export default Register;