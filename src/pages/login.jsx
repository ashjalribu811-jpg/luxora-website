import React, { useState } from "react";
import {
  Eye,
  EyeOff,
  CheckCircle2,
  X,
} from "lucide-react";

import { useGoogleLogin } from "@react-oauth/google";

import { useNavigate } from "react-router-dom";

const API_URL =
  "http://localhost:5000/api/auth";

const Login = () => {
  const navigate = useNavigate();

  const [loading, setLoading] =
    useState(false);

  const [showPassword, setShowPassword] =
    useState(false);

  // SUCCESS MODAL
  const [showSuccess, setShowSuccess] =
    useState(false);

  const [data, setData] = useState({
    email: "",
    password: "",
  });

  // GOOGLE LOGIN
  const googleLogin = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      try {
        setLoading(true);

        const res = await fetch(
          `${API_URL}/google`,
          {
            method: "POST",
            headers: {
              "Content-Type":
                "application/json",
            },
            body: JSON.stringify({
              accessToken:
                tokenResponse.access_token,
            }),
          }
        );

        const result =
          await res.json();

        if (!res.ok) {
          throw new Error(
            result.message
          );
        }

        localStorage.setItem(
          "user",
          JSON.stringify(result)
        );
        window.dispatchEvent(new Event("authChange"));

        // SHOW SUCCESS MODAL
        setShowSuccess(true);

        // REDIRECT
        setTimeout(() => {
          navigate("/");
        }, 2000);

      } catch (err) {
        alert(err.message);
      } finally {
        setLoading(false);
      }
    },

    onError: () => {
      alert("Google Login Failed");
    },
  });

  // LOGIN
  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await fetch(
        `${API_URL}/login`,
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify(data),
        }
      );

      const result =
        await res.json();

      if (!res.ok) {
        throw new Error(
          result.message
        );
      }

      localStorage.setItem(
        "user",
        JSON.stringify(result)
      );
      window.dispatchEvent(new Event("authChange"));

      // SHOW SUCCESS MODAL
      setShowSuccess(true);

      // REDIRECT
      setTimeout(() => {
        navigate("/");
      }, 2000);

    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-start justify-center px-4 pt-40">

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
                Login Successful
              </h2>

              <p className="text-sm text-white/50 leading-relaxed">
                Welcome back to Luxora.
                <br />
                Redirecting to homepage...
              </p>

            </div>

          </div>
        </div>
      )}

      {/* LOGIN CARD */}
      <div className="w-full max-w-md bg-[#0b0b0b] border border-white/10 rounded-3xl p-8 backdrop-blur-xl shadow-2xl">

        {/* TITLE */}
        <h1 className="text-3xl text-white text-center font-serif mb-8">
          Sign In
        </h1>

        {/* FORM */}
        <form
          onSubmit={handleLogin}
          className="space-y-5"
        >

          {/* EMAIL */}
          <input
            type="email"
            placeholder="Email Address"
            value={data.email}
            onChange={(e) =>
              setData({
                ...data,
                email: e.target.value,
              })
            }
            className="w-full h-12 px-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 outline-none focus:border-[#D4AF37]"
            required
          />

          {/* PASSWORD */}
          <div className="relative">

            <input
              type={
                showPassword
                  ? "text"
                  : "password"
              }
              placeholder="Password"
              value={data.password}
              onChange={(e) =>
                setData({
                  ...data,
                  password:
                    e.target.value,
                })
              }
              className="w-full h-12 px-4 pr-12 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 outline-none focus:border-[#D4AF37]"
              required
            />

            <button
              type="button"
              onClick={() =>
                setShowPassword(
                  !showPassword
                )
              }
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-[#D4AF37]"
            >
              {showPassword ? (
                <EyeOff size={18} />
              ) : (
                <Eye size={18} />
              )}
            </button>

          </div>

          {/* FORGOT PASSWORD */}
          <div className="flex justify-end -mt-2">

            <button
              type="button"
              onClick={() =>
                navigate(
                  "/forgot-password"
                )
              }
              className="text-sm text-[#D4AF37] hover:underline transition"
            >
              Forgot Password?
            </button>

          </div>

          {/* LOGIN BUTTON */}
          <button
            type="submit"
            className="w-full h-12 rounded-full bg-[#D4AF37] text-black font-medium hover:opacity-90 transition"
          >
            {loading
              ? "Loading..."
              : "Sign In"}
          </button>

        </form>

        {/* GOOGLE BUTTON */}
        <button
          onClick={() => googleLogin()}
          className="w-full h-12 mt-4 rounded-full border border-white/10 text-white hover:border-[#D4AF37] transition flex items-center justify-center gap-3"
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

          Continue With Google

        </button>

        {/* REGISTER */}
        <p className="text-center text-white/50 text-sm mt-7">

          Don’t have an account?

          <button
            onClick={() =>
              navigate("/register")
            }
            className="ml-2 text-[#D4AF37] hover:underline"
          >
            Register
          </button>

        </p>

      </div>
    </div>
  );
};

export default Login;