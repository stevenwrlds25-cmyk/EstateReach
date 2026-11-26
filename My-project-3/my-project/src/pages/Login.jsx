
import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "./context/AuthContext";

import {
  Briefcase,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  LogIn,
  Sparkles,
} from "lucide-react";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const successMessage = location.state?.message || "";

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const { email, password } = formData;

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    const result = login(email, password);

    if (!result.success) {
      setError(result.message);
      return;
    }

    navigate("/dashboard", { replace: true });
  };

  return (
    <main className="flex min-h-screen items-center justify-center overflow-x-clip bg-[#f8f7fc] p-3 sm:p-6 lg:p-10">

      <div className="grid min-h-[680px] w-full max-w-7xl overflow-hidden rounded-3xl border border-purple-100 bg-white shadow-2xl shadow-purple-950/5 lg:grid-cols-2">

        {/* LEFT SIDE */}
        <section className="relative hidden flex-col justify-between overflow-hidden bg-[#080711] p-12 text-white lg:flex">

          {/* Background effects */}
          <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-purple-600/25 blur-[100px]" />

          <div className="pointer-events-none absolute -bottom-20 -right-20 h-96 w-96 rounded-full bg-pink-600/20 blur-[100px]" />

          <div className="pointer-events-none absolute right-1/4 top-1/3 h-72 w-72 rounded-full bg-blue-600/10 blur-[100px]" />

          {/* Logo */}
          <div className="relative z-10 flex items-center gap-3">

            <div className="rounded-xl bg-gradient-to-br from-purple-600 to-pink-500 p-3 shadow-lg shadow-purple-900/30">
              <Briefcase size={28} />
            </div>

            <h1 className="text-3xl font-bold">
              Job
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Finder
              </span>
            </h1>

          </div>

          {/* Main Content */}
          <div className="relative z-10 max-w-lg">

            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-purple-400/20 bg-purple-500/10 px-4 py-2 text-xs font-semibold text-purple-300">
              <Sparkles size={15} />
              YOUR CAREER STARTS HERE
            </div>

            <h2 className="text-5xl font-extrabold leading-tight xl:text-6xl">
              Your Career.
              <span className="mt-2 block bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                Your Future.
              </span>
            </h2>

            <p className="mt-6 text-lg leading-relaxed text-slate-300">
              Welcome back! Continue exploring opportunities
              and take the next step in your professional journey.
            </p>

            <div className="mt-10 space-y-5">

              {[
                "Discover opportunities that match your skills",
                "Connect with potential employers",
                "Manage your job applications",
                "Build your professional future",
              ].map((item, index) => (

                <div key={index} className="flex items-center gap-4">

                  <div className="rounded-full bg-purple-500/15 p-1.5 text-purple-400">
                    <CheckCircle2 size={19} />
                  </div>

                  <p className="text-base text-slate-200">
                    {item}
                  </p>

                </div>

              ))}

            </div>

          </div>

          {/* Bottom */}
          <div className="relative z-10 border-t border-white/10 pt-6">
            <p className="text-sm text-slate-400">
              Your next opportunity starts here.
            </p>
          </div>

        </section>

        {/* RIGHT SIDE */}
        <section className="flex items-center justify-center px-5 py-10 sm:px-10 lg:px-14">

          <div className="w-full max-w-md">

            {/* Mobile Logo */}
            <div className="mb-10 flex items-center justify-center gap-2 lg:hidden">

              <div className="rounded-lg bg-gradient-to-br from-purple-600 to-pink-500 p-2 text-white">
                <Briefcase size={24} />
              </div>

              <h1 className="text-2xl font-bold text-slate-900">
                Job
                <span className="text-purple-600">
                  Finder
                </span>
              </h1>

            </div>

            {/* Register Link */}
            <div className="mb-10 flex justify-end text-sm">

              <span className="text-slate-500">
                New to JobFinder?
              </span>

              <Link
                to="/register"
                className="ml-2 font-semibold text-purple-600 transition hover:text-pink-600"
              >
                Sign Up <ArrowRight className="inline" size={15} />
              </Link>

            </div>

            {/* Heading */}
            <div className="mb-9 text-center">

              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-50 text-purple-600">
                <LogIn size={30} />
              </div>

              <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
                Welcome Back
              </h2>

              <p className="mt-3 text-sm text-slate-500 sm:text-base">
                Login to continue your job search.
              </p>

            </div>

            {/* Success Message */}
            {successMessage && (
              <div className="mb-5 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
                {successMessage}
              </div>
            )}

            {/* Error Message */}
            {error && (
              <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
                {error}
              </div>
            )}

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-6">

              {/* Email */}
              <div>

                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Email Address
                </label>

                <div className="relative">

                  <Mail
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    size={19}
                  />

                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email address"
                    autoComplete="email"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-4 pl-12 pr-4 text-sm outline-none transition focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10"
                  />

                </div>
              </div>

              {/* Password */}
              <div>

                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Password
                </label>

                <div className="relative">

                  <Lock
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    size={19}
                  />

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-4 pl-12 pr-12 text-sm outline-none transition focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-purple-600"
                  >
                    {showPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </button>

                </div>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 py-4 font-bold text-white shadow-lg shadow-purple-600/20 transition duration-200 hover:brightness-110 active:scale-[0.98]"
              >
                <LogIn size={20} />
                Login to Account
                <ArrowRight size={19} />
              </button>

            </form>

            {/* Security */}
            <div className="mt-8 flex items-center justify-center gap-2 rounded-xl border border-purple-100 bg-purple-50 p-4">

              <ShieldCheck className="shrink-0 text-purple-600" size={20} />

              <p className="text-xs text-slate-600 sm:text-sm">
                Welcome back to your JobFinder account.
              </p>

            </div>

            {/* Footer */}
            <p className="mt-7 text-center text-xs text-slate-400">
              © {new Date().getFullYear()} JobFinder. All rights reserved.
            </p>

          </div>

        </section>

      </div>

    </main>
  );
}

export default Login;
