import React, { useContext, useState } from "react";
import { Lock, ArrowRight, CornerRightUp } from "lucide-react";
import toast from "react-hot-toast";
import { AuthContext } from "../Provider/Provider";
import { Link, useNavigate } from "react-router";
import SignbyG from "./SignbyG";

const Login = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const LoginHandle = async (e) => {
    e.preventDefault();

    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;

    if (!email || !password) {
      toast.error("Please fill in all fields");
      setError("Please fill in all fields");
      return;
    }

    try {
      const result = await login(email, password);
      toast.success("Login successful!", { result });
      e.target.reset();
      navigate("/");
      console.log(result);
    } catch (err) {
      toast.error(`Login failed: ${err.message}`);
      setError(err.message);
    }
  };

  return (
    <div className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-slate-950 font-sans p-4">
      {/* --- Ambient Background Effects --- */}
      {/* Large glowing blob top left */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-600/30 rounded-full blur-[150px] -translate-x-1/2 -translate-y-1/2 opacity-50 pointer-events-none animate-pulse-slow" />
      {/* Large glowing blob bottom right */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-600/30 rounded-full blur-[150px] translate-x-1/2 translate-y-1/2 opacity-50 pointer-events-none animate-pulse-slow delay-500" />
      {/* Grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      {/* --- Main Content Container --- */}
      <div className="relative z-10 w-full max-w-4xl flex flex-col lg:flex-row items-center justify-between gap-12">
        {/* Left Side: Marketing Text */}
        <div className="text-center lg:text-left lg:w-1/2 space-y-6">
          <div className="flex items-center justify-center lg:justify-start gap-3">
            <Lock className="w-8 h-8 text-blue-400" />
            <span className="text-sm font-medium tracking-wider uppercase text-blue-400">
              Secure Access
            </span>
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
            Manage your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
              Model Flows
            </span>
          </h1>
          <p className="text-lg text-slate-400 max-w-lg mx-auto lg:mx-0">
            Log in to the ModFlow dashboard to deploy, monitor, and scale your
            machine learning models with enterprise-grade security.
          </p>
        </div>

        {/* Right Side: Login Card (Glassmorphism) */}
        <div className="w-full max-w-sm lg:w-1/2 relative">
          {/* Card Border Glow */}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500/50 to-purple-600/50 blur-xl opacity-30 pointer-events-none" />

          {/* Actual Card */}
          <div className="relative bg-slate-900/80 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-8 shadow-2xl space-y-6">
            <h2 className="text-3xl font-bold text-white mb-2 text-center">
              Welcome Back
            </h2>

            <form onSubmit={LoginHandle}>
              <div className="space-y-4">
                {/* Email Field */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300 flex items-center gap-1">
                    Email Address
                    <CornerRightUp className="w-3 h-3 text-slate-500" />
                  </label>
                  <input
                    type="email"
                    name="email"
                    className="w-full p-3 rounded-lg bg-slate-800 text-white border border-slate-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 placeholder-slate-500"
                    placeholder="name@company.com"
                  />
                </div>

                {/* Password Field */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">
                    Password
                  </label>
                  <input
                    type="password"
                    name="password"
                    className="w-full p-3 rounded-lg bg-slate-800 text-white border border-slate-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 placeholder-slate-500"
                    placeholder="••••••••"
                  />
                </div>

                {/* Forgot Password Link */}
                <div className="text-right">
                  {/* <a
                    href="#"
                    className="text-sm text-slate-500 hover:text-blue-400 transition-colors"
                  >
                    Forgot password?
                  </a> */}
                <Link to="/Forgetpass" className="text-sm text-slate-500 hover:text-blue-400 transition-colors">
                  Forgot password? </Link>
                </div>

                {error && (
                  <div className="text-red-500 text-sm mt-2">{error}</div>
                )}

                {/* Login Button */}
                <button className="group relative w-full px-8 py-3 bg-white text-slate-950 font-bold rounded-xl overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_40px_-10px_rgba(255,255,255,0.5)]">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500 opacity-90 group-hover:opacity-100 transition-opacity" />
                  <span className="relative flex items-center justify-center gap-2 text-white">
                    Secure Login
                    <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                  </span>
                </button>
               
              </div>
            </form>
           
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
