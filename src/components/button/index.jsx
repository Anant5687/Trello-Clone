import React from 'react';

const Button = ({ ctaText, className, onClick, id }) => {
  return (
    <button className={`py-1 px-3 bg-gray-400 rounded-lg ${className}`} id={id} onClick={onClick}>
      {' '}
      {ctaText}{' '}
    </button>
  );
};

export default Button;
