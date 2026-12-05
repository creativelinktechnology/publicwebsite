import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Footer.css';
import Marquee from '../Marquee/Marquee';
import { ArrowUpRight } from 'lucide-react';

const Footer = () => {
    const navigate = useNavigate();

    return (
        <footer className="footer-section">
            <div className="footer-marquee-wrapper">
                <Marquee duration="20s" className="footer-marquee">
                    <span className="marquee-text-item">Let's work together</span>
                    <StarIcon />
                    <span className="marquee-text-item">Let's work together</span>
                    <StarIcon />
                    <span className="marquee-text-item">Let's work together</span>
                    <StarIcon />
                    <span className="marquee-text-item">Let's work together</span>
                    <StarIcon />
                </Marquee>
            </div>

            <div className="footer-content">
                <h2 className="footer-heading">
                    Let's make something<br />
                    amazing together
                </h2>
                <button className="footer-cta-button" onClick={() => navigate('/contact')}>
                    Book a call
                    <span className="icon-circle">
                        <ArrowUpRight size={18} />
                    </span>
                </button>
            </div>

            <nav className="footer-links" aria-label="Footer">
                <Link to="/services">Services</Link>
                <Link to="/portfolio">Portfolio</Link>
                <Link to="/about">About Us</Link>
                <Link to="/contact">Contact</Link>
                <Link to="/blog/software-development-in-nepal">Software development in Nepal</Link>
                <Link to="/blog/best-it-company-in-nepal">Best IT company in Nepal</Link>
                <Link to="/blog/mobile-app-development-in-nepal">Mobile app development in Nepal</Link>
                <Link to="/blog/custom-website-development-in-nepal">Custom website in Nepal</Link>
                <Link to="/blog/ai-powered-software-in-nepal">AI-powered software in Nepal</Link>
            </nav>

            <div className="footer-copyright">
                <p>&copy; {new Date().getFullYear()} Creative Link Technology, Kathmandu, Nepal. All rights reserved.</p>
            </div>
        </footer>
    );
};

// Simple 4-point star SVG
const StarIcon = () => (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor" className="footer-star-icon">
        <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
    </svg>
);

export default Footer;
