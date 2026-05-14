import React, {
  useState,
  useRef,
} from "react";

import {
  Mail,
  ShieldCheck,
  CheckCircle2,
  X,
} from "lucide-react";

import {
  useLocation,
  useNavigate,
} from "react-router-dom";

const API_URL =
  "http://localhost:5000/api/auth";

const VerifyEmail = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // GET DATA FROM REGISTER PAGE
  const email =
    location.state?.email ||
    "your@email.com";

  const name =
    location.state?.name || "";

  // OTP
  const [code, setCode] = useState([
    "",
    "",
    "",
    "",
    "",
    "",
  ]);

  const inputs = useRef([]);

  // LOADING
  const [loading, setLoading] =
    useState(false);

  // SUCCESS MODAL
  const [showModal, setShowModal] =
    useState(false);

  // HANDLE OTP INPUT
  const handleChange = (
    value,
    index
  ) => {

    if (!/^[0-9]?$/.test(value))
      return;

    const newCode = [...code];
    newCode[index] = value;

    setCode(newCode);

    // NEXT INPUT
    if (value && index < 5) {
      inputs.current[
        index + 1
      ]?.focus();
    }
  };

  // BACKSPACE
  const handleKeyDown = (
    e,
    index
  ) => {

    if (
      e.key === "Backspace" &&
      !code[index] &&
      index > 0
    ) {
      inputs.current[
        index - 1
      ]?.focus();
    }
  };

  // VERIFY OTP
  const handleVerify =
    async () => {

      const otp = code.join("");

      if (otp.length !== 6) {
        alert(
          "Please enter 6 digit OTP"
        );
        return;
      }

      try {
        setLoading(true);

        const response =
          await fetch(
            `${API_URL}/verify-otp`,
            {
              method: "POST",
              headers: {
                "Content-Type":
                  "application/json",
              },
              body: JSON.stringify({
                email,
                otp,
              }),
            }
          );

        const data =
          await response.json();

        // ERROR
        if (!response.ok) {
          throw new Error(
            data.message
          );
        }

        // SHOW SUCCESS MODAL
        setShowModal(true);

        // GO SET PASSWORD PAGE
        setTimeout(() => {

          navigate(
            "/set-password",
            {
              state: {
                email,
                name,
              },
            }
          );

        }, 1800);

      } catch (error) {

        console.log(error);

        alert(
          error.message ||
            "OTP verification failed"
        );

      } finally {
        setLoading(false);
      }
    };

  // RESEND OTP
  const handleResend =
    async () => {

      try {

        const response =
          await fetch(
            `${API_URL}/send-otp`,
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

        alert("OTP Resent");

      } catch (error) {

        alert(
          error.message
        );

      }
    };

  return (
    <div className="min-h-screen bg-black flex items-start justify-center px-4 pt-40 relative overflow-hidden">

      {/* SUCCESS MODAL */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md">

          <div className="w-full max-w-sm rounded-3xl border border-white/10 bg-[#0b0b0b] p-8 text-center shadow-2xl animate-in fade-in zoom-in duration-300">

            {/* CLOSE */}
            <button
              onClick={() =>
                setShowModal(false)
              }
              className="absolute right-5 top-5 text-white/40 hover:text-white"
            >
              <X size={18} />
            </button>

            {/* ICON */}
            <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/20">

              <CheckCircle2
                size={42}
                className="text-[#D4AF37]"
              />

            </div>

            {/* TITLE */}
            <h2 className="text-2xl font-serif text-white mb-2">
              Verified
            </h2>

            <p className="text-sm text-white/50 leading-relaxed">
              Your email has been verified successfully.
            </p>

          </div>
        </div>
      )}

      {/* CARD */}
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#0b0b0b] p-8 text-center shadow-2xl">

        {/* ICON */}
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/5">

          <Mail className="text-[#D4AF37]" />

        </div>

        {/* TITLE */}
        <h1 className="mb-2 font-serif text-3xl text-white">
          Verify Email
        </h1>

        <p className="mb-8 text-sm leading-relaxed text-white/50">
          We sent a 6-digit code to
          <br />

          <span className="text-white">
            {email}
          </span>
        </p>

        {/* OTP INPUTS */}
        <div className="mb-8 flex justify-between gap-2">

          {code.map(
            (digit, i) => (
              <input
                key={i}
                ref={(el) =>
                  (inputs.current[i] =
                    el)
                }
                type="text"
                value={digit}
                onChange={(e) =>
                  handleChange(
                    e.target.value,
                    i
                  )
                }
                onKeyDown={(e) =>
                  handleKeyDown(
                    e,
                    i
                  )
                }
                maxLength={1}
                className="h-14 w-12 rounded-xl border border-white/10 bg-white/5 text-center text-lg font-medium text-white outline-none transition focus:border-[#D4AF37]"
              />
            )
          )}

        </div>

        {/* VERIFY BUTTON */}
        <button
          onClick={handleVerify}
          disabled={loading}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#D4AF37] font-medium text-black transition hover:opacity-90 disabled:opacity-50"
        >

          <ShieldCheck size={18} />

          {loading
            ? "Verifying..."
            : "Verify Email"}

        </button>

        {/* RESEND */}
        <p className="mt-6 text-sm text-white/40">

          Didn’t receive code?{" "}

          <button
            onClick={handleResend}
            className="text-[#D4AF37] hover:underline"
          >
            Resend
          </button>

        </p>

      </div>
    </div>
  );
};

export default VerifyEmail;