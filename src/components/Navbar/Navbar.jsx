import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, MessageCircle } from 'lucide-react';
import './Navbar.css';
import { company } from '../../data/company';

const links = [
    { to: '/services', label: 'Services' },
    { to: '/portfolio', label: 'Work' },
    { to: '/about', label: 'About' },
    { to: '/blog', label: 'Blog' },
    { to: '/contact', label: 'Contact' },
];

const Navbar = () => {
    const [open, setOpen] = useState(false);
    const close = () => setOpen(false);

    return (
        <header className="site-header">
            <div className="wrap site-header-row">
                <Link to="/" className="site-logo" onClick={close}>
                    <img src="/logo-dark.png" alt="Creative Link Technology" width="220" height="36" />
                </Link>

                <nav className={`site-nav${open ? ' is-open' : ''}`} aria-label="Main">
                    {links.map((l) => (
                        <NavLink key={l.to} to={l.to} onClick={close}>{l.label}</NavLink>
                    ))}
                </nav>

                <a href={company.whatsapp} target="_blank" rel="noopener noreferrer" className="site-demo">
                    <MessageCircle size={16} aria-hidden="true" />
                    Book a demo
                </a>

                <button
                    className="site-toggle"
                    aria-label={open ? 'Close menu' : 'Open menu'}
                    aria-expanded={open}
                    onClick={() => setOpen((o) => !o)}
                >
                    {open ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>
        </header>
    );
};

export default Navbar;
