import React, { useState } from "react";
import {
  Lock,
  Eye,
  EyeOff,
  CheckCircle2,
} from "lucide-react";

import {
  useNavigate,
  useParams,
} from "react-router-dom";

const API_URL =
  "http://localhost:5000/api/auth";

const ResetPassword = () => {
  const navigate = useNavigate();

  const { token } = useParams();

  const [password, setPassword] =
    useState("");

  const [
    confirmPassword,
    setConfirmPassword,
  ] = useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [
    showConfirmPassword,
    setShowConfirmPassword,
  ] = useState(false);

  const [loading, setLoading] =
    useState(false);

  const [success, setSuccess] =
    useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      return alert(
        "Passwords do not match"
      );
    }

    try {
      setLoading(true);

      const response = await fetch(
        `${API_URL}/reset-password/${token}`,
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            password,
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

      setSuccess(true);

      setTimeout(() => {
        navigate("/login");
      }, 2000);

    } catch (error) {
      alert(
        error.message ||
          "Reset failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">

      {/* SUCCESS */}
      {success && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">

          <div className="w-full max-w-sm rounded-3xl border border-[#D4AF37]/20 bg-[#0b0b0b] p-8 text-center">

            <div className="flex justify-center mb-5">

              <div className="w-20 h-20 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center">

                <CheckCircle2
                  size={42}
                  className="text-[#D4AF37]"
                />

              </div>

            </div>

            <h2 className="text-2xl font-serif text-white mb-3">
              Password Updated
            </h2>

            <p className="text-white/50 text-sm">
              Redirecting to login...
            </p>

          </div>
        </div>
      )}

      {/* CARD */}
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#0b0b0b] p-8 shadow-2xl">

        {/* ICON */}
        <div className="flex justify-center mb-6">

          <div className="w-16 h-16 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center">

            <Lock className="text-[#D4AF37]" />

          </div>

        </div>

        {/* TITLE */}
        <div className="text-center mb-8">

          <h1 className="text-3xl font-serif text-white mb-3">
            Reset Password
          </h1>

          <p className="text-sm text-white/50">
            Create your new password
          </p>

        </div>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          {/* PASSWORD */}
          <div className="relative">

            <input
              type={
                showPassword
                  ? "text"
                  : "password"
              }
              placeholder="New Password"
              value={password}
              onChange={(e) =>
                setPassword(
                  e.target.value
                )
              }
              className="w-full h-12 rounded-xl border border-white/10 bg-white/5 px-4 pr-12 text-white placeholder-white/30 outline-none focus:border-[#D4AF37]"
              required
            />

            <button
              type="button"
              onClick={() =>
                setShowPassword(
                  !showPassword
                )
              }
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40"
            >
              {showPassword ? (
                <EyeOff size={18} />
              ) : (
                <Eye size={18} />
              )}
            </button>

          </div>

          {/* CONFIRM */}
          <div className="relative">

            <input
              type={
                showConfirmPassword
                  ? "text"
                  : "password"
              }
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) =>
                setConfirmPassword(
                  e.target.value
                )
              }
              className="w-full h-12 rounded-xl border border-white/10 bg-white/5 px-4 pr-12 text-white placeholder-white/30 outline-none focus:border-[#D4AF37]"
              required
            />

            <button
              type="button"
              onClick={() =>
                setShowConfirmPassword(
                  !showConfirmPassword
                )
              }
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40"
            >
              {showConfirmPassword ? (
                <EyeOff size={18} />
              ) : (
                <Eye size={18} />
              )}
            </button>

          </div>

          {/* BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="w-full h-12 rounded-full bg-[#D4AF37] text-black font-medium hover:opacity-90 transition"
          >
            {loading
              ? "Updating..."
              : "Reset Password"}
          </button>

        </form>
      </div>
    </div>
  );
};

export default ResetPassword;