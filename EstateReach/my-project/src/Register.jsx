
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowLeft,
  Building2,
  CheckCircle2,
} from "lucide-react";

import "./Register.css";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

    setError("");
    setSuccess("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!form.fullName.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (!form.email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    if (form.password.length < 8) {
      setError("Your password must contain at least 8 characters.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Your passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      const savedUsers = JSON.parse(
        localStorage.getItem("estateReachUsers") || "[]"
      );

      const email = form.email.trim().toLowerCase();

      const existingUser = savedUsers.find(
        (user) => user.email === email
      );

      if (existingUser) {
        setError("An account with this email already exists.");
        return;
      }

      const newUser = {
        id: Date.now(),
        fullName: form.fullName.trim(),
        email,
        password: form.password,
      };

      savedUsers.push(newUser);

      localStorage.setItem(
        "estateReachUsers",
        JSON.stringify(savedUsers)
      );

      localStorage.setItem(
        "estateReachCurrentUser",
        JSON.stringify({
          id: newUser.id,
          fullName: newUser.fullName,
          email: newUser.email,
        })
      );

      setSuccess("Your EstateReach account has been created!");

      navigate("/dashboard");
    } catch (err) {
      setError("Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="register-page">
      <motion.div
        className="register-card"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Link to="/" className="register-back">
          <ArrowLeft size={18} />
          Back to home
        </Link>

        <div className="register-brand">
          <div className="register-logo">
            <Building2 size={28} />
          </div>
          <span>EstateReach</span>
        </div>

        <div className="register-heading">
          <h1>Create your account</h1>
          <p>
            Join EstateReach and start growing your real estate business.
          </p>
        </div>

        {error && (
          <div className="register-message register-error" role="alert">
            {error}
          </div>
        )}

        {success && (
          <div className="register-message register-success" role="status">
            <CheckCircle2 size={20} />
            <span>{success}</span>
          </div>
        )}

        <form className="register-form" onSubmit={handleSubmit}>
          <div className="register-field">
            <label htmlFor="fullName">Full name</label>
            <div className="register-input-wrapper">
              <User size={19} />
              <input
                id="fullName"
                type="text"
                name="fullName"
                placeholder="Enter your full name"
                value={form.fullName}
                onChange={handleChange}
                autoComplete="name"
                required
              />
            </div>
          </div>

          <div className="register-field">
            <label htmlFor="email">Email address</label>
            <div className="register-input-wrapper">
              <Mail size={19} />
              <input
                id="email"
                type="email"
                name="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                autoComplete="email"
                required
              />
            </div>
          </div>

          <div className="register-field">
            <label htmlFor="password">Password</label>
            <div className="register-input-wrapper">
              <Lock size={19} />
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Create a password"
                value={form.password}
                onChange={handleChange}
                autoComplete="new-password"
                minLength={8}
                required
              />
              <button
                type="button"
                className="register-eye"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>
          </div>

          <div className="register-field">
            <label htmlFor="confirmPassword">Confirm password</label>
            <div className="register-input-wrapper">
              <Lock size={19} />
              <input
                id="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                placeholder="Confirm your password"
                value={form.confirmPassword}
                onChange={handleChange}
                autoComplete="new-password"
                required
              />
              <button
                type="button"
                className="register-eye"
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
                aria-label="Toggle confirm password visibility"
              >
                {showConfirmPassword ? (
                  <EyeOff size={19} />
                ) : (
                  <Eye size={19} />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="register-submit"
            disabled={loading}
          >
            {loading ? "Creating account..." : "Create account"}
          </button>
        </form>

        <p className="register-login">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>

        <p className="register-terms">
          By creating an account, you agree to our terms and privacy policy.
        </p>
      </motion.div>
    </main>
  );
}

export default Register;
