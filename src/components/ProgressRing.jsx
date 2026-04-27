import React from 'react';

const ProgressRing = ({ value = 0, color = 'primary', size = 120, strokeWidth = 8, label, sublabel }) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;
  const fillColor = color === 'primary' ? '#ff8c32' : '#4de082';
  const glowColor = color === 'primary' ? 'rgba(255,140,50,0.6)' : 'rgba(77,224,130,0.6)';
  const uid = React.useId().replace(/:/g, '');

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: size, height: size }}>
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          style={{ transform: 'rotate(-90deg)' }}
        >
          <defs>
            <filter id={`glow-${uid}`}>
              <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {/* Track */}
          <circle
            cx={size / 2} cy={size / 2} r={radius}
            fill="none" stroke="rgba(245,239,230,0.08)"
            strokeWidth={strokeWidth} strokeLinecap="round"
          />
          {/* Progress arc */}
          <circle
            cx={size / 2} cy={size / 2} r={radius}
            fill="none" stroke={fillColor}
            strokeWidth={strokeWidth} strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            filter={`url(#glow-${uid})`}
            style={{ transition: 'stroke-dashoffset 1.2s ease' }}
          />
        </svg>
        {/* Center text */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center"
          style={{ color: fillColor }}
        >
          <span className="font-display font-bold" style={{ fontSize: size * 0.21 }}>{value}%</span>
        </div>
      </div>
      {label && (
        <div className="text-center">
          <p className="text-sm font-semibold font-body text-on-surface">{label}</p>
          {sublabel && <p className="text-xs font-body text-on-surface-variant">{sublabel}</p>}
        </div>
      )}
    </div>
  );
};

export default ProgressRing;
