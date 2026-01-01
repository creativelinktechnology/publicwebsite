import React from 'react';
import './Button.css';
import { ArrowUpRight } from 'lucide-react';

const Button = ({ children, className = '', icon = true, ...props }) => {
  return (
    <button className={`btn-primary ${className}`} {...props}>
      {children}
      {icon && <span className="btn-icon"><ArrowUpRight size={18} /></span>}
    </button>
  );
};

export default Button;
