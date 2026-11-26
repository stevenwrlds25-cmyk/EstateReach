import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Briefcase,
  Menu,
  X,
  LayoutDashboard,
  LogIn,
  UserPlus,
  Search
} from "lucide-react";

function Navbar() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileMenu(false);
  }, [location.pathname]);

  const links = [
    { name: "Home", path: "/home", icon: Briefcase },
    { name: "Browse Jobs", path: "/jobs", icon: Search },
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard }
  ];

  const active = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 border-b border-purple-100 bg-white/95 backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-[1500px] items-center justify-between px-5 lg:px-10">

        <Link to="/home" className="flex items-center gap-2">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#b126ff] via-[#ed3fae] to-[#5c50ed] text-white shadow-lg shadow-purple-500/20">
            <Briefcase size={23} />
          </div>
          <span className="text-2xl font-black text-[#171326]">
            Job<span className="gradient-text">Finder.</span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map(({ name, path }) => (
            <Link
              key={path}
              to={path}
              className={`font-semibold transition ${
                active(path)
                  ? "text-[#b126ff]"
                  : "text-[#77718b] hover:text-[#b126ff]"
              }`}
            >
              {name}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            to="/login"
            className="flex items-center gap-2 rounded-xl px-4 py-2.5 font-semibold text-[#77718b] transition hover:text-[#b126ff]"
          >
            <LogIn size={18} />
            Login
          </Link>

          <Link
            to="/register"
            className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#b126ff] to-[#ed3fae] px-5 py-2.5 font-bold text-white shadow-lg shadow-purple-500/20 transition hover:opacity-90"
          >
            <UserPlus size={18} />
            Get Started
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenu(!mobileMenu)}
          className="text-[#171326] md:hidden"
          aria-label="Toggle navigation"
        >
          {mobileMenu ? <X size={27} /> : <Menu size={27} />}
        </button>
      </nav>

      {mobileMenu && (
        <div className="space-y-4 border-t border-purple-100 bg-white p-5 md:hidden">
          {links.map(({ name, path }) => (
            <Link
              key={path}
              to={path}
              className={`block font-semibold ${
                active(path) ? "text-[#b126ff]" : "text-[#77718b]"
              }`}
            >
              {name}
            </Link>
          ))}

          <Link to="/login" className="block font-semibold text-[#77718b]">
            Login
          </Link>

          <Link
            to="/register"
            className="block font-bold text-[#b126ff]"
          >
            Get Started
          </Link>
        </div>
      )}
    </header>
  );
}

export default Navbar;