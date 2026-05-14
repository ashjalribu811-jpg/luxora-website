import React, {
  useRef,
  useState,
} from "react";

import {
  Mail,
  ArrowLeft,
  ShieldCheck,
  Eye,
  EyeOff,
  CheckCircle2,
  X,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

const API_URL =
  "http://localhost:5000/api/auth";

const ForgotPassword = () => {
  const navigate = useNavigate();

  // STEP
  const [step, setStep] =
    useState(1);

  // STATES
  const [email, setEmail] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [showSuccess, setShowSuccess] =
    useState(false);

  const [otp, setOtp] = useState([
    "",
    "",
    "",
    "",
    "",
    "",
  ]);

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

  const inputs = useRef([]);

  // SEND OTP
  const handleSendOtp = async (
    e
  ) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await fetch(
        `${API_URL}/forgot-password`,
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            email,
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

      setStep(2);

    } catch (error) {
      alert(
        error.message ||
          "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  // OTP INPUT
  const handleOtpChange = (
    value,
    index
  ) => {
    if (!/^[0-9]?$/.test(value))
      return;

    const newOtp = [...otp];
    newOtp[index] = value;

    setOtp(newOtp);

    if (value && index < 5) {
      inputs.current[
        index + 1
      ]?.focus();
    }
  };

  // VERIFY OTP
  const handleVerifyOtp =
    async () => {
      try {
        setLoading(true);

        const response =
          await fetch(
            `${API_URL}/verify-forgot-otp`,
            {
              method: "POST",
              headers: {
                "Content-Type":
                  "application/json",
              },
              body: JSON.stringify({
                email,
                otp: otp.join(""),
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

        setStep(3);

      } catch (error) {
        alert(
          error.message ||
            "Invalid OTP"
        );
      } finally {
        setLoading(false);
      }
    };

  // RESET PASSWORD
  const handleResetPassword =
    async (e) => {
      e.preventDefault();

      if (
        password !==
        confirmPassword
      ) {
        return alert(
          "Passwords do not match"
        );
      }

      try {
        setLoading(true);

        const response =
          await fetch(
            `${API_URL}/reset-password`,
            {
              method: "POST",
              headers: {
                "Content-Type":
                  "application/json",
              },
              body: JSON.stringify({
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

        // SUCCESS MODAL
        setShowSuccess(true);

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

      {/* SUCCESS MODAL */}
      {showSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm px-4">

          <div className="w-full max-w-sm rounded-3xl border border-[#D4AF37]/20 bg-[#0b0b0b] p-8 shadow-2xl">

            {/* CLOSE */}
            <div className="flex justify-end">
              <button
                onClick={() =>
                  setShowSuccess(
                    false
                  )
                }
                className="text-white/40 hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            {/* ICON */}
            <div className="flex justify-center mb-5">
              <div className="w-20 h-20 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center">

                <CheckCircle2
                  size={42}
                  className="text-[#D4AF37]"
                />

              </div>
            </div>

            {/* TEXT */}
            <div className="text-center">

              <h2 className="text-2xl font-serif text-white mb-3">
                Password Updated
              </h2>

              <p className="text-sm text-white/50 leading-relaxed">
                Your password has been
                reset successfully.
              </p>

            </div>

          </div>
        </div>
      )}

      {/* CARD */}
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#0b0b0b] p-8 shadow-2xl">

        {/* BACK */}
        <button
          onClick={() =>
            navigate("/login")
          }
          className="flex items-center gap-2 text-white/50 hover:text-[#D4AF37] transition mb-8"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        {/* STEP 1 */}
        {step === 1 && (
          <>
            {/* ICON */}
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center">

                <Mail className="text-[#D4AF37]" />

              </div>
            </div>

            {/* TITLE */}
            <div className="text-center mb-8">

              <h1 className="text-3xl font-serif text-white mb-3">
                Forgot Password
              </h1>

              <p className="text-sm text-white/50">
                Enter your email to
                receive OTP
              </p>

            </div>

            {/* FORM */}
            <form
              onSubmit={
                handleSendOtp
              }
              className="space-y-5"
            >

              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) =>
                  setEmail(
                    e.target.value
                  )
                }
                className="w-full h-12 rounded-xl border border-white/10 bg-white/5 px-4 text-white placeholder-white/30 outline-none focus:border-[#D4AF37]"
                required
              />

              <button
                type="submit"
                disabled={loading}
                className="w-full h-12 rounded-full bg-[#D4AF37] text-black font-medium"
              >
                {loading
                  ? "Sending..."
                  : "Send OTP"}
              </button>

            </form>
          </>
        )}

        {/* STEP 2 OTP */}
        {step === 2 && (
          <>
            <div className="text-center mb-8">

              <h1 className="text-3xl font-serif text-white mb-3">
                Verify OTP
              </h1>

              <p className="text-sm text-white/50">
                OTP sent to
                <br />
                <span className="text-[#D4AF37]">
                  {email}
                </span>
              </p>

            </div>

            {/* OTP BOXES */}
            <div className="flex justify-between gap-2 mb-6">

              {otp.map(
                (digit, i) => (
                  <input
                    key={i}
                    ref={(el) =>
                      (inputs.current[
                        i
                      ] = el)
                    }
                    value={digit}
                    onChange={(e) =>
                      handleOtpChange(
                        e.target
                          .value,
                        i
                      )
                    }
                    maxLength={1}
                    className="w-12 h-12 rounded-xl border border-white/10 bg-white/5 text-center text-white outline-none focus:border-[#D4AF37]"
                  />
                )
              )}

            </div>

            <button
              onClick={
                handleVerifyOtp
              }
              className="w-full h-12 rounded-full bg-[#D4AF37] text-black font-medium"
            >
              {loading
                ? "Verifying..."
                : "Verify OTP"}
            </button>
          </>
        )}

        {/* STEP 3 RESET */}
        {step === 3 && (
          <>
            <div className="text-center mb-8">

              <div className="flex justify-center mb-4">
                <ShieldCheck
                  className="text-[#D4AF37]"
                  size={40}
                />
              </div>

              <h1 className="text-3xl font-serif text-white mb-3">
                Reset Password
              </h1>

            </div>

            <form
              onSubmit={
                handleResetPassword
              }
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
                  className="w-full h-12 rounded-xl border border-white/10 bg-white/5 px-4 pr-12 text-white outline-none focus:border-[#D4AF37]"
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
                  value={
                    confirmPassword
                  }
                  onChange={(e) =>
                    setConfirmPassword(
                      e.target.value
                    )
                  }
                  className="w-full h-12 rounded-xl border border-white/10 bg-white/5 px-4 pr-12 text-white outline-none focus:border-[#D4AF37]"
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

              <button
                type="submit"
                disabled={loading}
                className="w-full h-12 rounded-full bg-[#D4AF37] text-black font-medium"
              >
                {loading
                  ? "Updating..."
                  : "Reset Password"}
              </button>

            </form>
          </>
        )}

      </div>
    </div>
  );
};

export default ForgotPassword;