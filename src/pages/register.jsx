import React, { useState } from "react";
import {
  ShieldCheck,
  CheckCircle2,
  X,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

const API_URL = "http://localhost:5000/api/auth";

const Register = () => {
  const navigate = useNavigate();

  const [loading, setLoading] =
    useState(false);

  // SUCCESS MODAL
  const [showSuccess, setShowSuccess] =
    useState(false);

  const [formData, setFormData] =
    useState({
      fullName: "",
      email: "",
    });

  // HANDLE INPUT
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // SEND OTP + GO VERIFY PAGE
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.fullName ||
      !formData.email
    ) {
      alert("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      // SEND OTP API
      const response = await fetch(
        `${API_URL}/send-otp`,
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            email: formData.email,
          }),
        }
      );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data.message
        );
      }

      // SHOW SUCCESS MODAL
      setShowSuccess(true);

      // GO VERIFY PAGE AFTER 2 SEC
      setTimeout(() => {
        navigate("/verify", {
          state: {
            email: formData.email,
            name: formData.fullName,
          },
        });
      }, 2000);

    } catch (error) {
      console.log(error);

      alert(
        error.message ||
          "Failed to send OTP"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-start justify-center px-4 pt-32">

      {/* SUCCESS MODAL */}
      {showSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm px-4">

          <div className="w-full max-w-sm rounded-3xl border border-[#D4AF37]/20 bg-[#0b0b0b] p-8 shadow-2xl animate-[fadeIn_.3s_ease]">

            {/* CLOSE */}
            <div className="flex justify-end">
              <button
                onClick={() =>
                  setShowSuccess(false)
                }
                className="text-white/40 hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            {/* ICON */}
            <div className="flex justify-center mb-5">
              <div className="w-20 h-20 rounded-full bg-[#D4AF37]/10 flex items-center justify-center border border-[#D4AF37]/30">

                <CheckCircle2
                  size={42}
                  className="text-[#D4AF37]"
                />

              </div>
            </div>

            {/* TEXT */}
            <div className="text-center">

              <h2 className="text-2xl font-serif text-white mb-3">
                OTP Sent Successfully
              </h2>

              <p className="text-sm text-white/50 leading-relaxed">
                Verification code has been
                sent to your email.
                <br />
                Redirecting to verify page...
              </p>

            </div>

          </div>
        </div>
      )}

      {/* CARD */}
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#0b0b0b] p-8 backdrop-blur-xl shadow-2xl">

        {/* TITLE */}
        <div className="text-center mb-8">

          <h1 className="text-3xl font-serif text-white mb-2">
            Create Account
          </h1>

          <p className="text-sm text-white/50">
            Join Luxora for a premium
            experience
          </p>

        </div>

        {/* GOOGLE BUTTON */}
        <button
          type="button"
          className="w-full h-12 rounded-full border border-white/10 text-white flex items-center justify-center gap-3 hover:border-[#D4AF37] transition-all duration-300"
        >

          {/* GOOGLE ICON */}
          <svg
            width="18"
            height="18"
            viewBox="0 0 48 48"
          >

            <path
              fill="#FFC107"
              d="M43.6 20.5H42V20H24v8h11.3C33.7 32.9 29.4 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.6 6.1 29.6 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.7-.4-3.5z"
            />

            <path
              fill="#FF3D00"
              d="M6.3 14.7l6.6 4.8C14.7 16 19 12 24 12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.6 6.1 29.6 4 24 4 16.3 4 9.6 8.3 6.3 14.7z"
            />

            <path
              fill="#4CAF50"
              d="M24 44c5.3 0 10.2-2 13.9-5.3l-6.4-5.2C29.5 35.9 26.9 37 24 37c-5.3 0-9.8-3.5-11.4-8.3l-6.6 5.1C9.4 40.2 16.2 44 24 44z"
            />

            <path
              fill="#1976D2"
              d="M43.6 20.5H42V20H24v8h11.3c-1.1 3-3.2 5.5-6 7.2l6.4 5.2C38.9 37.1 44 31.2 44 24c0-1.3-.1-2.7-.4-3.5z"
            />

          </svg>

          Continue with Google

        </button>

        {/* DIVIDER */}
        <div className="flex items-center my-7">

          <div className="flex-1 h-px bg-white/10"></div>

          <span className="px-4 text-[10px] tracking-[0.3em] text-white/40 uppercase">
            OR REGISTER
          </span>

          <div className="flex-1 h-px bg-white/10"></div>

        </div>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          {/* NAME */}
          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleChange}
            required
            className="w-full h-12 rounded-xl border border-white/10 bg-white/5 px-4 text-white placeholder-white/30 outline-none focus:border-[#D4AF37] transition"
          />

          {/* EMAIL */}
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full h-12 rounded-xl border border-white/10 bg-white/5 px-4 text-white placeholder-white/30 outline-none focus:border-[#D4AF37] transition"
          />

          {/* VERIFY BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="w-full h-12 rounded-full bg-[#D4AF37] text-black font-medium flex items-center justify-center gap-2 hover:opacity-90 transition disabled:opacity-50"
          >

            <ShieldCheck size={18} />

            {loading
              ? "Sending OTP..."
              : "Verify Email"}

          </button>

        </form>

        {/* FOOTER */}
        <div className="mt-7 text-center">

          <p className="text-xs text-white/40 leading-relaxed">
            By continuing you agree to our
            Terms & Privacy Policy
          </p>

          <button
            onClick={() =>
              navigate("/login")
            }
            className="mt-5 text-sm text-[#D4AF37] hover:underline"
          >
            Already have an account?
            Sign In
          </button>

        </div>
      </div>
    </div>
  );
};

export default Register;