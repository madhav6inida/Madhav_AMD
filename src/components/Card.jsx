import React from 'react';

const Card = ({ children, className = '', variant = 'default', ...props }) => {
  const cls = variant === 'elevated' ? 'card-elevated' : 'card-base';
  return (
    <article className={`${cls} ${className}`} {...props}>
      {children}
    </article>
  );
};

export default Card;
