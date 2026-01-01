import React from 'react';
import './Navbar.css';
import Button from '../Button/Button';

const Navbar = () => {
    return (
        <div className="navbar-container">
            <nav className="navbar">
                <div className="logo-container">
                    <img src="/logo.png" alt="FirstPlace" className="nav-logo" />
                </div>

                <div className="nav-links">
                    <a href="#why-us">Why Us</a>
                    <a href="#about-us">About Us</a>
                    <a href="#portfolio">Portfolio</a>
                </div>

                <div className="cta-container">
                    <Button icon={false} className="nav-btn">Contact Us</Button>
                </div>
            </nav>
        </div>
    );
};

export default Navbar;
