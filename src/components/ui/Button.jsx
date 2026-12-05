import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

// Renders a router link for `to`, or a normal anchor for `href`.
const Button = ({ to, href, variant = 'sun', children, ...props }) => {
    const content = (
        <>
            {children}
            <ArrowUpRight size={18} aria-hidden="true" />
        </>
    );
    return to ? (
        <Link to={to} className={`btn btn-${variant}`} {...props}>{content}</Link>
    ) : (
        <a href={href} className={`btn btn-${variant}`} {...props}>{content}</a>
    );
};

export default Button;
