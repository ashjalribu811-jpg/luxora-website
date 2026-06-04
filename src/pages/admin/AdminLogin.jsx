import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Mail, Lock, ShieldCheck } from "lucide-react";
import Swal from "sweetalert2";
import axios from "axios";

export default function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/api/admin/login", {
        email,
        password,
      });

   localStorage.setItem("admin", "true");
localStorage.setItem("adminToken", "admin-token");
navigate("/dashboard");

      await Swal.fire({
        icon: "success",
        title: "Welcome Admin",
        text: "Login successful. Redirecting to dashboard...",
        background: "#09090b",
        color: "#ffffff",
        confirmButtonColor: "#eab308",
        timer: 2000,
        showConfirmButton: false,
      });

   
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Login Failed",
        text: "Invalid admin email or password",
        background: "#09090b",
        color: "#ffffff",
        confirmButtonColor: "#eab308",
      });
    }
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-black via-zinc-950 to-black flex items-center justify-center px-4 overflow-hidden">
      <div className="absolute w-96 h-96 bg-yellow-500/10 blur-3xl rounded-full"></div>

      <form
        onSubmit={handleLogin}
        className="relative z-10 w-full max-w-md backdrop-blur-xl bg-white/5 border border-yellow-500/20 rounded-3xl p-8 shadow-[0_0_40px_rgba(234,179,8,0.15)]"
      >
        <div className="flex justify-center mb-5">
          <div className="w-16 h-16 rounded-full bg-yellow-500 flex items-center justify-center">
            <ShieldCheck size={30} className="text-black" />
          </div>
        </div>

        <h1 className="text-3xl font-bold text-center text-yellow-500">
          Luxora Admin
        </h1>

        <p className="text-zinc-400 text-center mt-2 mb-8">
          Sign in to manage products, orders and customers
        </p>

        <div className="relative mb-5">
          <Mail size={18} className="absolute left-4 top-4 text-zinc-500" />

          <input
            type="email"
            placeholder="Admin Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full pl-12 pr-4 py-3 bg-black/40 border border-zinc-700 rounded-xl text-white outline-none focus:border-yellow-500 transition"
          />
        </div>

        <div className="relative mb-6">
          <Lock size={18} className="absolute left-4 top-4 text-zinc-500" />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full pl-12 pr-4 py-3 bg-black/40 border border-zinc-700 rounded-xl text-white outline-none focus:border-yellow-500 transition"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-yellow-500 hover:bg-yellow-400 text-black font-bold py-3 rounded-xl transition duration-300 shadow-lg hover:shadow-yellow-500/30"
        >
          Login to Dashboard
        </button>

        <p className="text-center text-zinc-500 text-sm mt-6">
          Luxora Admin Panel © 2026
        </p>
      </form>
    </div>
  );
}