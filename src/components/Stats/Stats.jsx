import React from 'react';
import './Stats.css';
import { Link } from 'react-router-dom';
import { Sparkles, Code, Globe, Smartphone, Drone, Megaphone, PenTool, ChevronRight } from 'lucide-react';

import Marquee from '../Marquee/Marquee';
import testimonials from '../../data/testimonials';

// Only real, filled-in quotes go live. In development, empty entries show a
// reminder card so it's obvious which client still needs to send a quote.
const filled = testimonials.filter((t) => t.quote.trim());
const showDrafts = import.meta.env.DEV && filled.length < testimonials.length;
const items = showDrafts ? testimonials : filled;

const services = [
    { name: 'Software Development', icon: Code, className: 'dark tag-web-design' },
    { name: 'Web Development', icon: Globe, className: 'tag-social-media' },
    { name: 'App Development', icon: Smartphone, className: 'dark tag-marketing' },
    { name: 'Drone Technology', icon: Drone, className: 'tag-paid-ads' },
    { name: 'Digital Marketing', icon: Megaphone, className: 'tag-branding' },
    { name: 'Graphic Design', icon: PenTool, className: 'dark tag-content-creation' },
];

const initials = (text) =>
    text
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((w) => w[0].toUpperCase())
        .join('');

const ReviewCard = ({ quote, name, role, company }) => {
    const isDraft = !quote.trim();
    const who = name || company;
    return (
        <figure className={`review-card${isDraft ? ' review-card-draft' : ''}`}>
            <blockquote className="review-body">
                {isDraft
                    ? `Waiting for a quote from ${company}. Add it in src/data/testimonials.js.`
                    : `“${quote}”`}
            </blockquote>
            <div className="review-header">
                <span className="review-avatar">{initials(who)}</span>
                <div className="review-info">
                    <figcaption className="review-name">{who}</figcaption>
                    <p className="review-username">
                        {name ? [role, company].filter(Boolean).join(', ') : role}
                    </p>
                </div>
            </div>
        </figure>
    );
};

const Stats = () => {
    const half = Math.ceil(items.length / 2);
    const firstRow = items.slice(0, half);
    const secondRow = items.slice(half);

    return (
        <section className="stats-section">
            <div className="stats-container">
                {/* Left Card: Services */}
                <div className="stat-card services-card">
                    <h3 className="services-title">Services</h3>
                    <div className="tags-container">
                        {services.map(({ name, icon, className }) => (
                            <Link key={name} to="/services" className={`service-tag ${className}`}>
                                <span className="tag-icon">{React.createElement(icon, { size: 20 })}</span>
                                {name}
                                <ChevronRight size={18} className="tag-arrow" />
                            </Link>
                        ))}
                        <span className="star-icon">
                            <Sparkles size={20} fill="currentColor" />
                        </span>
                    </div>
                </div>

                {/* Middle Column: Stats */}
                <div className="middle-column">
                    <div className="stat-metric-card metric-dark">
                        <div className="metric-value">1.2M+</div>
                        <div className="metric-label">users have interacted with websites built by us.</div>
                    </div>
                    <div className="stat-metric-card metric-light">
                        <div className="metric-value">$3M</div>
                        <div className="metric-label">in funding raised by start-ups we've worked with.</div>
                    </div>
                </div>

                {/* Right Card: Testimonials (falls back to client names until quotes are added) */}
                {items.length === 0 ? (
                    <div className="stat-card clients-mini-card">
                        <h3 className="services-title">Clients who trust us</h3>
                        <div className="clients-mini-list">
                            {testimonials.map((t) => (
                                <span key={t.company}>{t.company}</span>
                            ))}
                        </div>
                    </div>
                ) : (
                    <div className="stat-card testimonial-card">
                        <h3 className="services-title testimonial-title">What clients say</h3>
                        <div className="testimonial-rows">
                            <Marquee pauseOnHover duration="45s">
                                {firstRow.map((t) => (
                                    <ReviewCard key={t.company + t.name} {...t} />
                                ))}
                            </Marquee>
                            {secondRow.length > 0 && (
                                <Marquee reverse pauseOnHover duration="45s">
                                    {secondRow.map((t) => (
                                        <ReviewCard key={t.company + t.name} {...t} />
                                    ))}
                                </Marquee>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Stats;
