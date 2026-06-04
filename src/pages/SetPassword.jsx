import React, { useState } from "react";

import {
  Check,
  Eye,
  EyeOff,
  Info,
} from "lucide-react";

import {
  useNavigate,
  useLocation,
} from "react-router-dom";

const API_URL =
  "http://localhost:5000/api/auth";

const SetPassword = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // DATA FROM VERIFY PAGE
  const email =
    location.state?.email || "";

  const name =
    location.state?.name || "";

  const [loading, setLoading] =
    useState(false);

  const [
    showSuccess,
    setShowSuccess,
  ] = useState(false);

  const [showPassword, setShowPassword] =
    useState(false);

  const [
    showConfirmPassword,
    setShowConfirmPassword,
  ] = useState(false);

  const [password, setPassword] =
    useState("");

  const [
    confirmPassword,
    setConfirmPassword,
  ] = useState("");

  // PASSWORD STRENGTH
  const getStrength = () => {
    if (password.length === 0) return 0;
    if (password.length < 6) return 1;
    if (password.length < 10) return 2;
    if (password.length < 12) return 3;
    return 4;
  };

  const strength = getStrength();

  // REGISTER USER
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!password || !confirmPassword) {
      alert("Please fill all fields");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        `${API_URL}/register`,
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            name,
            email,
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

      // SAVE USER
      localStorage.setItem(
        "user",
        JSON.stringify(data)
      );
      window.dispatchEvent(new Event("authChange"));

      // SHOW SUCCESS MODAL
      setShowSuccess(true);

      // REDIRECT
      setTimeout(() => {
        navigate("/login");
      }, 2500);

    } catch (error) {
      console.log(error);

      alert(
        error.message ||
          "Registration failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-black text-white flex flex-col items-center justify-center px-4 py-20">

      {/* CARD */}
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#0b0b0b] p-8 shadow-2xl backdrop-blur-xl">

        {/* TITLE */}
        <div className="mb-10 text-center">

          <h1 className="mb-3 font-serif text-3xl text-white">
            Set Password
          </h1>

          <p className="text-sm text-white/50">
            Create a secure password
            for your Luxora account
          </p>

        </div>

        {/* EMAIL */}
        <div className="mb-6 rounded-2xl border border-white/10 bg-white/[0.03] p-4">

          <p className="mb-1 text-xs text-white/40">
            REGISTERING WITH
          </p>

          <p className="text-sm text-[#D4AF37]">
            {email}
          </p>

        </div>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >

          {/* PASSWORD */}
          <div>

            <label className="mb-2 block text-sm text-white">
              Password
            </label>

            <div className="relative">

              <input
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                placeholder="Enter password"
                value={password}
                onChange={(e) =>
                  setPassword(
                    e.target.value
                  )
                }
                className="h-12 w-full rounded-xl border border-white/10 bg-white/5 px-4 pr-12 text-white placeholder-white/30 outline-none transition focus:border-[#D4AF37]"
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

            {/* STRENGTH */}
            <div className="mt-4 flex gap-2">

              {[1, 2, 3, 4].map(
                (i) => (
                  <div
                    key={i}
                    className={`h-1.5 flex-1 rounded-full transition-all ${
                      i <= strength
                        ? "bg-[#D4AF37]"
                        : "bg-white/10"
                    }`}
                  />
                )
              )}

            </div>

            {/* INFO */}
            <div className="mt-3 flex items-center gap-2 text-white/40">

              <Info size={14} />

              <span className="text-xs">
                Use uppercase,
                numbers & symbols
              </span>

            </div>
          </div>

          {/* CONFIRM PASSWORD */}
          <div>

            <label className="mb-2 block text-sm text-white">
              Confirm Password
            </label>

            <div className="relative">

              <input
                type={
                  showConfirmPassword
                    ? "text"
                    : "password"
                }
                placeholder="Confirm password"
                value={confirmPassword}
                onChange={(e) =>
                  setConfirmPassword(
                    e.target.value
                  )
                }
                className="h-12 w-full rounded-xl border border-white/10 bg-white/5 px-4 pr-12 text-white placeholder-white/30 outline-none transition focus:border-[#D4AF37]"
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
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="h-12 w-full rounded-full bg-[#D4AF37] font-medium text-black transition hover:opacity-90 disabled:opacity-50"
          >
            {loading
              ? "Creating Account..."
              : "Complete Registration"}
          </button>

        </form>
      </div>

      {/* SUCCESS MODAL */}
      {showSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm px-4">

          <div className="w-full max-w-sm rounded-3xl border border-[#D4AF37]/20 bg-[#0b0b0b] p-8 text-center shadow-2xl">

            {/* ICON */}
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#D4AF37]">

              <Check
                size={32}
                className="text-black"
                strokeWidth={3}
              />

            </div>

            {/* TITLE */}
            <h2 className="mb-3 text-2xl font-serif text-white">
              Account Created
            </h2>

            {/* TEXT */}
            <p className="text-sm leading-relaxed text-white/50">
              Your Luxora account
              has been successfully
              created.
            </p>

            {/* LOADER */}
            <div className="mt-6 flex justify-center">

              <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#D4AF37]/20 border-t-[#D4AF37]"></div>

            </div>

            <p className="mt-4 text-xs uppercase tracking-widest text-[#D4AF37]">
              Redirecting to Login
            </p>

          </div>
        </div>
      )}

    </div>
  );
};

export default SetPassword;