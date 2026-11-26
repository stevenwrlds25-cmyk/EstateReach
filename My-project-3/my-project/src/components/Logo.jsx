
import React from 'react';
import { Briefcase } from 'lucide-react';

const Logo = ({ size = 45, showName = true, variant = 'light' }) => {
  const isDark = variant === 'dark';

  return (
    <div className="flex items-center gap-3">

      {/* LOGO ICON */}
      <div
        className="flex shrink-0 items-center justify-center rounded-xl text-white shadow-lg shadow-purple-500/20"
        style={{
          width: size,
          height: size,
          background: 'linear-gradient(135deg, #b126ff, #ed3fae, #5c50ed)',
        }}
      >
        <Briefcase
          size={size * 0.52}
          strokeWidth={2.5}
        />
      </div>

      {/* BRAND NAME */}
      {showName && (
        <span
          className={`whitespace-nowrap text-xl font-black tracking-tight sm:text-2xl ${
            isDark ? 'text-white' : 'text-slate-950'
          }`}
        >
          Job<span className="gradient-text">Finder.</span>
        </span>
      )}

    </div>
  );
};

export default Logo;
