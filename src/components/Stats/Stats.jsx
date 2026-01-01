import React from 'react';
import './Stats.css';
import { Sparkles } from 'lucide-react';

import Marquee from '../Marquee/Marquee';

const reviews = [
    {
        name: "Jack",
        username: "@jack",
        body: "I've never seen anything like this before. It's amazing. I love it.",
        img: "https://avatar.vercel.sh/jack",
    },
    {
        name: "Jill",
        username: "@jill",
        body: "I don't know what to say. I'm speechless. This is amazing.",
        img: "https://avatar.vercel.sh/jill",
    },
    {
        name: "John",
        username: "@john",
        body: "I'm at a loss for words. This is amazing. I love it.",
        img: "https://avatar.vercel.sh/john",
    },
    {
        name: "Jane",
        username: "@jane",
        body: "I'm at a loss for words. This is amazing. I love it.",
        img: "https://avatar.vercel.sh/jane",
    },
    {
        name: "Jenny",
        username: "@jenny",
        body: "I'm at a loss for words. This is amazing. I love it.",
        img: "https://avatar.vercel.sh/jenny",
    },
    {
        name: "James",
        username: "@james",
        body: "I'm at a loss for words. This is amazing. I love it.",
        img: "https://avatar.vercel.sh/james",
    },
];

const firstRow = reviews.slice(0, reviews.length / 2);
const secondRow = reviews.slice(reviews.length / 2);

const ReviewCard = ({ img, name, username, body }) => {
    return (
        <figure className="review-card">
            <div className="review-header">
                <img className="review-avatar" width="32" height="32" alt="" src={img} />
                <div className="review-info">
                    <figcaption className="review-name">{name}</figcaption>
                    <p className="review-username">{username}</p>
                </div>
            </div>
            <blockquote className="review-body">{body}</blockquote>
        </figure>
    );
};

const Stats = () => {
    return (
        <section className="stats-section">
            <div className="stats-container">
                {/* Left Card: Services */}
                <div className="stat-card services-card">
                    <h3 className="services-title">Services</h3>
                    <div className="tags-container">
                        <span className="service-tag dark tag-web-design">Web Development</span>
                        <span className="service-tag tag-social-media">App Deveopment</span>
                        <span className="service-tag dark tag-marketing">Digital Marketing</span>
                        <span className="star-icon">
                            <Sparkles size={20} fill="currentColor" />
                        </span>
                        <span className="service-tag tag-paid-ads">Paid Ads</span>
                        <span className="service-tag tag-branding">Graphic Design</span>
                        <span className="service-tag dark tag-content-creation">Printing Services</span>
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

                {/* Right Card: Testimonial Marquee */}
                <div className="stat-card testimonial-card">
                    <h3 className="services-title" style={{ width: '100%', padding: '16px 0 0 32px', marginBottom: '60px' }}>Testimonials</h3>
                    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <Marquee pauseOnHover duration="40s">
                            {firstRow.map((review) => (
                                <ReviewCard key={review.username} {...review} />
                            ))}
                        </Marquee>
                        <Marquee reverse pauseOnHover duration="40s">
                            {secondRow.map((review) => (
                                <ReviewCard key={review.username} {...review} />
                            ))}
                        </Marquee>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Stats;
