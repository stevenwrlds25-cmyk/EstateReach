
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';

import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Briefcase,
  ArrowRight,
  ShieldCheck,
  Sparkles
} from 'lucide-react';

function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const { name, email, password, confirmPassword } = formData;

    if (!name.trim() || !email.trim() || !password || !confirmPassword) {
      setError('Please fill in all fields.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    try {
      setLoading(true);

      const result = await register(
        name.trim(),
        email.trim(),
        password
      );

      if (!result.success) {
        setError(result.message || 'Registration failed.');
        return;
      }

      navigate('/login', {
        state: {
          message: 'Account created successfully! Please log in.'
        }
      });
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    'w-full bg-slate-50 border border-slate-200 rounded-xl py-3.5 pl-11 pr-11 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition focus:bg-white focus:border-[#b126ff] focus:ring-4 focus:ring-[#b126ff]/10';

  return (
    <div className="min-h-screen bg-[#f8f7fc] px-4 py-6 sm:px-8 sm:py-10 overflow-hidden">

      {/* Background decoration */}
      <div className="fixed -top-40 -right-40 w-96 h-96 rounded-full bg-purple-300/30 blur-3xl pointer-events-none" />
      <div className="fixed -bottom-40 -left-40 w-96 h-96 rounded-full bg-pink-300/30 blur-3xl pointer-events-none" />
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-indigo-200/20 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto">

        {/* Top navigation */}
        <header className="flex items-center justify-between mb-10 sm:mb-14">

          <Link to="/" className="flex items-center gap-3">
            <div className="w-11 h-11 bg-[#080711] text-[#b126ff] rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/10">
              <Briefcase size={23} />
            </div>

            <span className="text-2xl font-extrabold tracking-tight text-[#171326]">
              JobFinder<span className="gradient-text">.</span>
            </span>
          </Link>

          <div className="text-sm text-slate-600">
            Already a member?
            <Link
              to="/login"
              className="ml-2 font-bold text-[#b126ff] hover:text-[#ed3fae] transition-colors"
            >
              Sign in
            </Link>
          </div>

        </header>

        {/* Main content */}
        <div className="grid lg:grid-cols-[1fr_1.05fr] gap-12 lg:gap-20 items-center max-w-5xl mx-auto">

          {/* Left introduction */}
          <section className="hidden lg:block">

            <div className="inline-flex items-center gap-2 rounded-full bg-purple-100 text-purple-700 px-4 py-2 text-xs font-bold uppercase tracking-wider mb-7">
              <Sparkles size={15} />
              Your next chapter starts here
            </div>

            <h1 className="text-5xl xl:text-6xl font-black tracking-tight leading-[1.12] text-[#171326]">
              Work that
              <span className="block gradient-text">moves you</span>
              forward.
            </h1>

            <p className="text-[#77718b] text-lg leading-8 mt-7 max-w-md">
              Create your account and discover opportunities
              that bring your skills, ambition and career goals together.
            </p>

            {/* Benefits */}
            <div className="mt-10 space-y-5">

              {[
                'Explore opportunities from different companies',
                'Find roles that match your skills',
                'Keep track of your career journey'
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-full bg-purple-100 text-[#b126ff] flex items-center justify-center">
                    <span className="text-xs font-bold">{index + 1}</span>
                  </div>
                  <p className="text-[#171326] font-medium">{item}</p>
                </div>
              ))}

            </div>

            {/* Decorative card */}
            <div className="mt-12 max-w-sm bg-[#080711] rounded-2xl p-6 text-white shadow-xl shadow-purple-900/10 relative overflow-hidden">

              <div className="absolute -right-12 -top-12 w-36 h-36 bg-purple-600/30 blur-3xl rounded-full" />
              <div className="absolute -bottom-12 -left-12 w-36 h-36 bg-pink-600/20 blur-3xl rounded-full" />

              <div className="relative z-10">

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-400 text-xs">YOUR CAREER JOURNEY</p>
                    <p className="text-xl font-bold mt-2">Start with one step.</p>
                  </div>

                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#b126ff] via-[#ed3fae] to-[#5c50ed] flex items-center justify-center shadow-lg shadow-purple-500/20">
                    <ArrowRight size={25} />
                  </div>
                </div>

                <div className="h-1.5 bg-white/10 rounded-full mt-7 overflow-hidden">
                  <div className="h-full w-1/3 bg-gradient-to-r from-[#b126ff] to-[#ed3fae] rounded-full" />
                </div>

                <p className="text-xs text-slate-400 mt-3">
                  Create your profile and get started.
                </p>

              </div>
            </div>

          </section>

          {/* Registration card */}
          <section className="w-full max-w-xl mx-auto">

            <div className="bg-white/90 backdrop-blur-xl rounded-3xl border border-purple-100 shadow-xl shadow-purple-900/5 p-6 sm:p-9 lg:p-10">

              {/* Form heading */}
              <div className="mb-8">

                <div className="w-12 h-12 rounded-2xl bg-purple-100 text-[#b126ff] flex items-center justify-center mb-6">
                  <User size={24} />
                </div>

                <p className="text-[#b126ff] text-xs font-extrabold uppercase tracking-[0.18em]">
                  Create your account
                </p>

                <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-[#171326] mt-2">
                  Join JobFinder
                </h2>

                <p className="text-sm text-[#77718b] mt-3">
                  Enter your details to get started.
                </p>

              </div>

              {/* Error */}
              {error && (
                <div
                  role="alert"
                  className="bg-red-50 border border-red-200 text-red-600 rounded-xl px-4 py-3 mb-5 text-sm"
                >
                  {error}
                </div>
              )}

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-5">

                {/* Name */}
                <div>
                  <label htmlFor="register-name" className="block text-sm font-semibold text-[#171326] mb-2">
                    Full name
                  </label>

                  <div className="relative">
                    <User
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      id="register-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      autoComplete="name"
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="register-email" className="block text-sm font-semibold text-[#171326] mb-2">
                    Email address
                  </label>

                  <div className="relative">
                    <Mail
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      id="register-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      autoComplete="email"
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label htmlFor="register-password" className="block text-sm font-semibold text-[#171326] mb-2">
                    Password
                  </label>

                  <div className="relative">
                    <Lock
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      id="register-password"
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Create a password"
                      autoComplete="new-password"
                      className={inputClass}
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#b126ff] transition-colors"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>

                  <p className="text-xs text-slate-400 mt-2">
                    Use at least 6 characters.
                  </p>
                </div>

                {/* Confirm password */}
                <div>
                  <label htmlFor="register-confirm-password" className="block text-sm font-semibold text-[#171326] mb-2">
                    Confirm password
                  </label>

                  <div className="relative">
                    <Lock
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      id="register-confirm-password"
                      type={showConfirmPassword ? 'text' : 'password'}
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      placeholder="Enter your password again"
                      autoComplete="new-password"
                      className={inputClass}
                    />

                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#b126ff] transition-colors"
                    >
                      {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-[#b126ff] via-[#ed3fae] to-[#5c50ed] hover:opacity-90 text-white font-bold py-4 rounded-xl shadow-lg shadow-purple-600/20 transition-all duration-200 active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Creating account...
                    </>
                  ) : (
                    <>
                      Create account
                      <ArrowRight size={19} />
                    </>
                  )}
                </button>

              </form>

              {/* Security */}
              <div className="flex items-center justify-center gap-2 mt-7 text-xs text-slate-400">
                <ShieldCheck size={16} className="text-[#b126ff]" />
                Your information is handled securely.
              </div>

            </div>

            <p className="text-center text-xs text-slate-400 mt-6">
              © {new Date().getFullYear()} JobFinder. All rights reserved.
            </p>

          </section>

        </div>

      </div>
    </div>
  );
}

export default Register;
