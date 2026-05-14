import React, { useState, useEffect } from "react";
import { X, Eye, EyeOff, Check } from "lucide-react";
import { useGoogleLogin } from "@react-oauth/google";
import logo from "../assets/images/logo.png";

const API_URL = "http://localhost:5000/api/auth";

const Auth = ({ onBack = () => {} }) => {
  const [view, setView] = useState("welcome");

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [otp, setOtp] = useState("");
  const [showOtpModal, setShowOtpModal] = useState(false);

  const [otpLoading, setOtpLoading] = useState(false);
  const [verifyLoading, setVerifyLoading] = useState(false);

  const [registerStep, setRegisterStep] = useState(1);
  const [isVerified, setIsVerified] = useState(false);

  const [successModal, setSuccessModal] = useState({
    show: false,
    title: "",
    message: "",
  });

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const [registerData, setRegisterData] = useState({
    name: "",
    email: "",
    password: "",
  });

  // LOCK SCROLL
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  // SUCCESS MODAL
  const openSuccessModal = (title, message) => {
    setSuccessModal({ show: true, title, message });
  };

  useEffect(() => {
    if (successModal.show) {
      const timer = setTimeout(() => {
        setSuccessModal({ show: false, title: "", message: "" });
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [successModal.show]);

  // GOOGLE LOGIN
  const googleLogin = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      try {
        setLoading(true);

        const response = await fetch(`${API_URL}/google`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            accessToken: tokenResponse.access_token,
          }),
        });

        const data = await response.json();
        if (!response.ok) throw new Error(data.message);

        localStorage.setItem("user", JSON.stringify(data));

        openSuccessModal("Welcome Back", "Google sign in successful.");
        setTimeout(() => onBack(), 1800);
      } catch (err) {
        alert(err.message);
      } finally {
        setLoading(false);
      }
    },
    onError: () => alert("Google Login Failed"),
  });

  // LOGIN
  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(loginData),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message);

      localStorage.setItem("user", JSON.stringify(data));

      openSuccessModal("Welcome Back", "Signed in successfully.");
      setTimeout(() => onBack(), 1800);
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  // REGISTER FINAL
  const handleRegister = async (e) => {
    e.preventDefault();

    if (!isVerified) return alert("Verify Email First");

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(registerData),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message);

      localStorage.setItem("user", JSON.stringify(data));

      openSuccessModal("Account Created", "Your Luxora account is ready.");
      setTimeout(() => onBack(), 1800);
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  // SEND OTP
  const sendOtp = async () => {
    if (!registerData.email) return alert("Enter Email First");

    try {
      setOtpLoading(true);

      const response = await fetch(`${API_URL}/send-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: registerData.email }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message);

      setShowOtpModal(true);
    } catch (err) {
      alert(err.message);
    } finally {
      setOtpLoading(false);
    }
  };

  // VERIFY OTP
  const verifyOtp = async () => {
    if (!otp) return alert("Enter OTP");

    try {
      setVerifyLoading(true);

      const response = await fetch(`${API_URL}/verify-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: registerData.email,
          otp,
        }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message);

      setIsVerified(true);
      setShowOtpModal(false);
      setRegisterStep(2);

      openSuccessModal("Email Verified", "Continue registration");
    } catch (err) {
      alert(err.message);
    } finally {
      setVerifyLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[9999] bg-black/80 backdrop-blur-xl flex items-center justify-center px-4">

      <div className="relative w-full max-w-[420px] rounded-[2rem] bg-[#0b0b0b] border border-white/10 p-7">

        {/* CLOSE */}
        <button onClick={onBack} className="absolute right-5 top-5 text-white/40 hover:text-white">
          <X size={20} />
        </button>

        {/* LOGO */}
        <div className="flex justify-center mb-6">
          <img src={logo} className="h-12" />
        </div>

        {/* WELCOME */}
        {view === "welcome" && (
          <div className="space-y-4 text-center">
            <h2 className="text-2xl text-white font-serif">
              Welcome To Luxora
            </h2>

            <button
              onClick={() => setView("login")}
              className="w-full h-12 rounded-full bg-[#D4AF37] text-black"
            >
              Sign In
            </button>
          </div>
        )}

        {/* LOGIN */}
        {view === "login" && (
          <form onSubmit={handleLogin} className="space-y-4">

            <h2 className="text-2xl text-white text-center font-serif">
              Sign In
            </h2>

            <input
              type="email"
              placeholder="Email"
              value={loginData.email}
              onChange={(e) =>
                setLoginData({ ...loginData, email: e.target.value })
              }
              className="w-full h-12 px-4 rounded-xl bg-white/5 border border-white/10 text-white"
            />

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={loginData.password}
                onChange={(e) =>
                  setLoginData({ ...loginData, password: e.target.value })
                }
                className="w-full h-12 px-4 pr-12 rounded-xl bg-white/5 border border-white/10 text-white"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <button className="w-full h-12 rounded-full bg-[#D4AF37] text-black">
              {loading ? "Loading..." : "Sign In"}
            </button>

            <button
              type="button"
              onClick={() => googleLogin()}
              className="w-full h-12 rounded-full border border-white/10 text-white"
            >
              Continue With Google
            </button>

            <p className="text-center text-white/50 text-sm">
              Don’t have an account?
              <button
                type="button"
                onClick={() => {
                  setView("register");
                  setRegisterStep(1);
                  setIsVerified(false);
                }}
                className="text-[#D4AF37] ml-2"
              >
                Register
              </button>
            </p>

          </form>
        )}

        {/* REGISTER */}
        {view === "register" && (
          <form onSubmit={handleRegister} className="space-y-4">

            <h2 className="text-2xl text-white text-center font-serif">
              Create Account
            </h2>

            {registerStep === 1 && (
              <>
                <input
                  placeholder="Name"
                  value={registerData.name}
                  onChange={(e) =>
                    setRegisterData({ ...registerData, name: e.target.value })
                  }
                  className="w-full h-12 px-4 rounded-xl bg-white/5 border border-white/10 text-white"
                />

                <input
                  placeholder="Email"
                  value={registerData.email}
                  onChange={(e) =>
                    setRegisterData({ ...registerData, email: e.target.value })
                  }
                  className="w-full h-12 px-4 rounded-xl bg-white/5 border border-white/10 text-white"
                />

                <button
                  type="button"
                  onClick={sendOtp}
                  className="w-full h-12 rounded-full border border-white/10 text-white"
                >
                  {otpLoading ? "Sending OTP..." : "Verify Email"}
                </button>
              </>
            )}

            {registerStep === 2 && (
              <div className="text-center space-y-3">
                <Check className="mx-auto text-green-400" />
                <p className="text-white">Email Verified</p>

                <button
                  type="button"
                  onClick={() => setRegisterStep(3)}
                  className="w-full h-12 rounded-full bg-[#D4AF37] text-black"
                >
                  Continue
                </button>
              </div>
            )}

            {registerStep === 3 && (
              <>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  value={registerData.password}
                  onChange={(e) =>
                    setRegisterData({ ...registerData, password: e.target.value })
                  }
                  className="w-full h-12 px-4 rounded-xl bg-white/5 border border-white/10 text-white"
                />

                <button className="w-full h-12 rounded-full bg-[#D4AF37] text-black">
                  {loading ? "Creating..." : "Create Account"}
                </button>
              </>
            )}

          </form>
        )}

      </div>

      {/* OTP MODAL */}
      {showOtpModal && (
        <div className="fixed inset-0 z-[10000] bg-black/70 flex items-center justify-center">
          <div className="w-full max-w-[340px] bg-[#0a0a0a] border border-white/10 rounded-[2rem] p-7">

            <h2 className="text-2xl text-white text-center mb-5">
              Verify OTP
            </h2>

            <input
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="Enter OTP"
              className="w-full h-12 px-4 rounded-xl bg-white/5 border border-white/10 text-white"
            />

            <button
              onClick={verifyOtp}
              className="w-full h-12 rounded-full bg-[#D4AF37] text-black mt-5"
            >
              {verifyLoading ? "Verifying..." : "Verify OTP"}
            </button>

          </div>
        </div>
      )}

      {/* SUCCESS MODAL */}
      {successModal.show && (
        <div className="fixed inset-0 z-[10001] flex items-center justify-center bg-black/70">
          <div className="bg-[#0b0b0b] border border-white/10 rounded-[2rem] p-7 text-center">
            <h2 className="text-2xl text-white mb-4">{successModal.title}</h2>
            <p className="text-white">{successModal.message}</p>
          </div>
        </div>
      )}

    </div>
  );
};

export default Auth;