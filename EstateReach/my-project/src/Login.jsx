
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Eye,
  EyeOff,
  ArrowLeft,
  LockKeyhole,
  LogOut,
  CheckCircle,
  Building2,
} from "lucide-react";
import "./Login.css";

const demoAccounts = [
  {
    email: "client@estatereach.com",
    password: "Client123!",
    role: "client",
    name: "EstateReach Client",
  },
  {
    email: "admin@estatereach.com",
    password: "Admin123!",
    role: "admin",
    name: "EstateReach Administrator",
  },
];

export default function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState("client");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loggedIn, setLoggedIn] = useState(() => {
    return localStorage.getItem("estateReachDemoUser") || "";
  });

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    const account = demoAccounts.find(
      (user) =>
        user.email.toLowerCase() === email.trim().toLowerCase() &&
        user.password === password &&
        user.role === role
    );

    if (!account) {
      setError("Invalid email, password or account type. Please try again.");
      return;
    }

    localStorage.setItem(
      "estateReachDemoUser",
      JSON.stringify({
        email: account.email,
        role: account.role,
        name: account.name,
      })
    );

    setLoggedIn(
      JSON.stringify({
        email: account.email,
        role: account.role,
        name: account.name,
      })
    );
  };

  const handleLogout = () => {
    localStorage.removeItem("estateReachDemoUser");
    setLoggedIn("");
    setEmail("");
    setPassword("");
    setError("");
  };

  if (loggedIn) {
    const user = JSON.parse(loggedIn);

    return (
      <div className="login-page">
        <motion.div
          className="login-card success-card"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="login-brand">
            <div className="login-logo">ER</div>
            <span>
              Estate<span>Reach</span>
            </span>
          </div>

          <div className="success-icon">
            <CheckCircle size={35} />
          </div>

          <div className="login-heading">
            <h1>Welcome back!</h1>
            <p>You have successfully signed in to EstateReach.</p>
          </div>

          <div className="user-details">
            <Building2 size={22} />
            <div>
              <strong>{user.name}</strong>
              <span>{user.email}</span>
              <small>{user.role.toUpperCase()} ACCOUNT</small>
            </div>
          </div>

          <button
            className="login-submit"
            onClick={() => navigate("/")}
          >
            Continue to website
          </button>

          <button
            className="logout-button"
            onClick={handleLogout}
          >
            <LogOut size={17} /> Sign out
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="login-page">
      <motion.div
        className="login-card"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <button
          className="login-back"
          onClick={() => navigate("/")}
          type="button"
        >
          <ArrowLeft size={18} /> Back to website
        </button>

        <div className="login-brand">
          <div className="login-logo">ER</div>
          <span>
            Estate<span>Reach</span>
          </span>
        </div>

        <div className="login-heading">
          <div className="login-icon">
            <LockKeyhole size={24} />
          </div>

          <h1>Welcome back</h1>
          <p>Sign in to continue to your EstateReach account.</p>
        </div>

        <div className="login-role">
          <button
            className={role === "client" ? "active" : ""}
            onClick={() => {
              setRole("client");
              setError("");
            }}
            type="button"
          >
            Client
          </button>

          <button
            className={role === "admin" ? "active" : ""}
            onClick={() => {
              setRole("admin");
              setError("");
            }}
            type="button"
          >
            Admin
          </button>
        </div>

        <form onSubmit={handleLogin}>
          <label htmlFor="login-email">Email address</label>
          <input
            id="login-email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="username"
            required
          />

          <label htmlFor="login-password">Password</label>

          <div className="password-field">
            <input
              id="login-password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? (
                <EyeOff size={19} />
              ) : (
                <Eye size={19} />
              )}
            </button>
          </div>

          {error && (
            <div className="login-error">
              {error}
            </div>
          )}

          <div className="login-options">
            <label className="remember-option">
              <input type="checkbox" />
              Remember me
            </label>
            <span className="demo-label">DEMO ACCESS</span>
          </div>

          <button className="login-submit" type="submit">
            Sign in as {role === "admin" ? "Admin" : "Client"}
          </button>
        </form>

        <div className="demo-info">
          <strong>Demo login</strong>
          <p>
            Use the demo account credentials provided to test the login
            experience.
          </p>
        </div>

        <p className="login-security">
          EstateReach Demo Authentication
        </p>
      </motion.div>
    </div>
  );
}
