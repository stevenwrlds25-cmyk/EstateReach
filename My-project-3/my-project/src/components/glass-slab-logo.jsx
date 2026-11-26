
import React, { useState } from 'react';

export function GlassSlabLogo({
  logo = '/logo.svg',
  colors = [
    '#b126ff',
    '#8d2cff',
    '#ed3fae',
    '#5c50ed',
    '#a855f7',
  ],
  style = {},
}) {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="glass-logo-container" style={style}>
      <div className="glass-logo">

        {colors.map((color, index) => (
          <div
            key={index}
            className="glass-slab"
            style={{
              background: color,
              transform: `translateY(${index * 8}px) rotate(${index * -3}deg)`,
              zIndex: colors.length - index,
            }}
          />
        ))}

        <div className="glass-logo-center">
          {!imageError ? (
            <img
              src={logo}
              alt="JobFinder logo"
              onError={() => setImageError(true)}
            />
          ) : (
            <span
              className="text-5xl font-black"
              style={{
                background: 'linear-gradient(120deg, #b126ff, #ed3fae, #5c50ed)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              J
            </span>
          )}
        </div>

      </div>
    </div>
  );
}

export default GlassSlabLogo;
