import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import './Navbar.css';
import Button from '../Button/Button';

const links = [
    { to: '/services', label: 'Services' },
    { to: '/portfolio', label: 'Portfolio' },
    { to: '/blog', label: 'Blog' },
    { to: '/about', label: 'About Us' },
];

const Navbar = () => {
    const navigate = useNavigate();
    const [open, setOpen] = useState(false);

    return (
        <div className="navbar-container">
            <nav className="navbar">
                <Link to="/" className="logo-container">
                    <img src="/logo.png" alt="Creative Link Technology" className="nav-logo" />
                </Link>

                <div className="nav-links">
                    {links.map((l) => (
                        <NavLink key={l.to} to={l.to}>{l.label}</NavLink>
                    ))}
                </div>

                <div className="cta-container">
                    <Button icon={false} className="nav-btn" onClick={() => { setOpen(false); navigate('/contact'); }}>Contact Us</Button>
                    <button
                        className="nav-toggle"
                        aria-label={open ? 'Close menu' : 'Open menu'}
                        aria-expanded={open}
                        onClick={() => setOpen((o) => !o)}
                    >
                        {open ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </nav>

            {open && (
                <div className="nav-mobile-menu">
                    {links.map((l) => (
                        <NavLink key={l.to} to={l.to} onClick={() => setOpen(false)}>{l.label}</NavLink>
                    ))}
                    <NavLink to="/contact" className="nav-mobile-cta" onClick={() => setOpen(false)}>Contact Us</NavLink>
                </div>
            )}
        </div>
    );
};

export default Navbar;
