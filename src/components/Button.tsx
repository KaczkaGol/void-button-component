import React from 'react';
import '../index.css';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

const Button = ({ children, className, ...props }: ButtonProps) => {
  return (
    <button 
      className={`button ${className || ''}`}
      {...props}
    >
      <span>{children}</span>
    </button>
  );
};

export default Button;