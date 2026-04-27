import React from 'react';

const Chip = ({ label, color = 'neutral', className = '' }) => {
  const cls = {
    primary: 'chip-primary',
    secondary: 'chip-secondary',
    neutral: 'chip-neutral',
  }[color];

  return <span className={`${cls} ${className}`}>{label}</span>;
};

export default Chip;
