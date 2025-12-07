import React, { useContext, useState } from "react";
import { Lock, ArrowRight, CornerRightUp } from "lucide-react";
import { AuthContext } from "../Provider/Provider";
import { Navigate, useNavigate } from "react-router";
import toast from "react-hot-toast";
import SignbyG from "./SignbyG";

const Register = () => {
  const { createUser, updateUserData } = useContext(AuthContext);
  const navigate = useNavigate();

  const [error, setError] = useState("");

  const HandleRegister = (e) => {
    e.preventDefault();
    setError("");

    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    const photoURL = form.url.value;
    const password = form.password.value;
    const confirmPassword = form.confirmPassword.value;

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    const validatePassword = (password) => {
      if (password.length < 6) {
        return "Password must be at least 6 characters long.";
      }

      if (!/[A-Z]/.test(password)) {
        return "Password must contain at least one uppercase letter.";
      }

      if (!/[a-z]/.test(password)) {
        return "Password must contain at least one lowercase letter.";
      }

      return null;
    };

    const validationMsg = validatePassword(password);
    if (validationMsg) {
      setError(validationMsg);
      return;
    }

    if (!email || !password) {
      setError("Email and password are required");
      return;
    }

    createUser(email, password)
      .then(() => {
        return updateUserData(name, photoURL);
      })
      .then(() => {
        toast.success("Profile updated successfully!");
        navigate("/");
      })
      .catch((error) => {
        toast.error(error.message);
        setError(error.message);
      });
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
            Start your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
              Model Flows
            </span>
          </h1>
          <p className="text-lg text-slate-400 max-w-lg mx-auto lg:mx-0">
            Create your ModFlow account to deploy, monitor, and scale your
            machine learning models instantly and securely.
          </p>
        </div>

        {/* Right Side: Register Card (Glassmorphism) */}
        <div className="w-full max-w-sm lg:w-1/2 relative">
          {/* Card Border Glow */}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500/50 to-purple-600/50 blur-xl opacity-30 pointer-events-none" />

          {/* Actual Card */}
          <div className="relative bg-slate-900/80 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-8 shadow-2xl space-y-6">
            <h2 className="text-3xl font-bold text-white mb-2 text-center">
              Create Your Account
            </h2>

            <form onSubmit={HandleRegister}>
              <div className="space-y-4">
                {/* Name Field */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300 flex items-center gap-1">
                    Full Name
                    <CornerRightUp className="w-3 h-3 text-slate-500" />{" "}
                    {/* Highlighted as the first required input */}
                  </label>
                  <input
                    type="text"
                    name="name"
                    className="w-full p-3 rounded-lg bg-slate-800 text-white border border-slate-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 placeholder-slate-500"
                    placeholder="John Doe"
                  />
                </div>

                {/* Email Field */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300 flex items-center gap-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    className="w-full p-3 rounded-lg bg-slate-800 text-white border border-slate-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 placeholder-slate-500"
                    placeholder="name@company.com"
                  />
                </div>

                {/* Photo URL Field */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300 flex items-center gap-1">
                    Photo URL (Optional)
                  </label>
                  <input
                    type="url"
                    name="url"
                    className="w-full p-3 rounded-lg bg-slate-800 text-white border border-slate-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 placeholder-slate-500"
                    placeholder="https://example.com/profile.jpg"
                  />
                </div>

                {/* Password Field */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">
                    Password
                  </label>
                  <input
                    className="w-full p-3 rounded-lg bg-slate-800 text-white border border-slate-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 placeholder-slate-500"
                    placeholder="••••••••"
                    type="password"
                    name="password"
                  />
                </div>

                {/* Confirm Password Field */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    name="confirmPassword"
                    className="w-full p-3 rounded-lg bg-slate-800 text-white border border-slate-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 placeholder-slate-500"
                    placeholder="••••••••"
                  />
                </div>

                {/* Login Link */}
                <div className="text-right pt-2">
                  <a
                    href="#"
                    className="text-sm text-slate-500 hover:text-blue-400 transition-colors"
                  >
                    Already have an account? Log in
                  </a>
                </div>

                {error && <p className="text-red-500 mb-3">{error}</p>}

                {/* Register Button */}
                <button className="group relative w-full px-8 py-3 bg-white text-slate-950 font-bold rounded-xl overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_40px_-10px_rgba(255,255,255,0.5)]">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500 opacity-90 group-hover:opacity-100 transition-opacity" />
                  <span className="relative flex items-center justify-center gap-2 text-white">
                    Create Account
                    <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                  </span>
                </button>
              </div>
            </form>
            <div className="mt-4">
              <AuthContext.Provider value={{ createUser, updateUserData }}>
                <SignbyG setError={setError} />
              </AuthContext.Provider>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
