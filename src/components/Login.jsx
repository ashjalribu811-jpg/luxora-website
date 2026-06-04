import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useGoogleLogin } from "@react-oauth/google";

const API_URL = "http://localhost:5000/api/auth";

const Login = ({ onSwitchToRegister, onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  // GOOGLE LOGIN
  const googleLogin = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      try {
        setLoading(true);

        const res = await fetch(`${API_URL}/google`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            accessToken: tokenResponse.access_token,
          }),
        });

        const data = await res.json();
        if (!res.ok) throw new Error(data.message);

        localStorage.setItem("user", JSON.stringify(data));
        window.dispatchEvent(new Event("authChange"));
        onSuccess?.("Google login successful");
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

      const res = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(loginData),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      localStorage.setItem("user", JSON.stringify(data));
      window.dispatchEvent(new Event("authChange"));
      onSuccess?.("Login successful");
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">

      <h2 className="text-2xl text-white text-center font-serif">
        Sign In
      </h2>

      <form onSubmit={handleLogin} className="space-y-4">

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

      </form>

      <p className="text-center text-white/50 text-sm">
        Don’t have an account?
        <button
          className="text-[#D4AF37] ml-2"
          onClick={onSwitchToRegister}
        >
          Register
        </button>
      </p>

    </div>
  );
};

export default Login;