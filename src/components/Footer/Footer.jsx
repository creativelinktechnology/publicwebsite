import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone } from 'lucide-react';
import './Footer.css';
import Button from '../ui/Button';
import { company } from '../../data/company';
import { posts } from '../../data/blog';

const Footer = () => (
    <footer className="site-footer">
        <div className="footer-call">
            <div className="wrap footer-call-row">
                <h2>Let&rsquo;s make something amazing together</h2>
                <Button to="/contact" variant="ink">Book a call</Button>
            </div>
        </div>

        <div className="wrap footer-grid">
            <div className="footer-brand">
                <img src="/logo.png" alt="Creative Link Technology" width="260" height="43" loading="lazy" />
                <p>Software, websites and mobile apps from Bagbazar, Kathmandu.</p>
                <div className="footer-contact">
                    <a href={company.tel} className="btn btn-sun">
                        <Phone size={18} aria-hidden="true" />
                        Call us
                    </a>
                    <a href={`mailto:${company.email}`} className="btn btn-line">
                        <Mail size={18} aria-hidden="true" />
                        Email us
                    </a>
                </div>
                <a href={company.map} target="_blank" rel="noopener noreferrer">{company.address}</a>
            </div>

            <nav aria-label="Company">
                <h3>Company</h3>
                <Link to="/services">Services</Link>
                <Link to="/portfolio">Portfolio</Link>
                <Link to="/about">About Us</Link>
                <Link to="/blog">Blog</Link>
                <Link to="/contact">Contact</Link>
                <a href={company.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
            </nav>

            <nav aria-label="Guides">
                <h3>Guides</h3>
                {posts.map((p) => (
                    <Link key={p.slug} to={`/blog/${p.slug}`}>{p.title.split(':')[0]}</Link>
                ))}
            </nav>
        </div>

        <div className="stripes" aria-hidden="true" />
        <div className="footer-legal">
            <p className="wrap">&copy; {new Date().getFullYear()} Creative Link Technology. All rights reserved.</p>
        </div>
    </footer>
);

export default Footer;
