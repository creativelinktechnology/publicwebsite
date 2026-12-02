import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import './Page.css';
import './Portfolio.css';
import Button from '../components/Button/Button';
import ScreenshotFrame from '../components/ScreenshotFrame/ScreenshotFrame';
import { websites, software } from '../data/projects';

const domainOf = (url) => url.replace(/^https?:\/\//, '').replace(/\/$/, '');

const VisitLink = ({ url, label = 'Visit site' }) =>
    url ? (
        <a href={url} target="_blank" rel="noopener noreferrer" className="visit-link">
            {label}
            <ArrowUpRight size={16} />
        </a>
    ) : null;

const Portfolio = () => {
    const navigate = useNavigate();
    const featured = websites.find((w) => w.featured);
    const otherSites = websites.filter((w) => !w.featured);

    return (
        <section className="page portfolio-page">
            <div className="page-container">
                <header className="page-intro">
                    <div>
                        <span className="section-tag">Our Work</span>
                        <h1 className="page-title">
                            Work that's <span>live</span> and in use every day
                        </h1>
                    </div>
                    <p className="page-lead">
                        Websites for brokers, law firms, travel companies and media houses, and the
                        software behind trading platforms, NGOs, retail stores and schools. Here's a
                        selection of what we've built in Nepal and abroad.
                    </p>
                </header>

                {/* Websites */}
                <div className="page-section">
                    <div className="section-heading">
                        <h2>Websites</h2>
                        <p>{websites.length} sites designed and developed for clients across six industries.</p>
                    </div>

                    {featured && (
                        <article className="featured-project">
                            <ScreenshotFrame
                                image={featured.image}
                                alt={`${featured.name} website`}
                                address={domainOf(featured.url)}
                            />
                            <div className="featured-info">
                                <span className="project-category">{featured.category}</span>
                                <h3>{featured.name}</h3>
                                <p>{featured.summary}</p>
                                <VisitLink url={featured.url} />
                            </div>
                        </article>
                    )}

                    <div className="sites-grid">
                        {otherSites.map((site) => (
                            <a
                                key={site.url}
                                href={site.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="site-card"
                            >
                                <ScreenshotFrame
                                    image={site.image}
                                    alt={`${site.name} website`}
                                    address={domainOf(site.url)}
                                />
                                <div className="site-meta">
                                    <div>
                                        <h3>{site.name}</h3>
                                        <span className="project-category">{site.category}</span>
                                    </div>
                                    <span className="site-arrow">
                                        <ArrowUpRight size={18} />
                                    </span>
                                </div>
                            </a>
                        ))}
                    </div>
                </div>

                {/* Custom software */}
                <div className="page-section">
                    <div className="section-heading">
                        <h2>Custom software</h2>
                        <p>
                            Systems built around how each client actually works: accounting, CRM,
                            trading, retail and learning.
                        </p>
                    </div>

                    <div className="software-list">
                        {software.map((item, i) => (
                            <article key={item.client + item.name} className="software-row">
                                <div className="software-shot">
                                    <ScreenshotFrame image={item.image} alt={`${item.name} for ${item.client}`} />
                                </div>
                                <div className="software-info">
                                    <span className="software-index">{String(i + 1).padStart(2, '0')}</span>
                                    <span className="software-client">{item.client}</span>
                                    <h3>{item.name}</h3>
                                    <span className="project-category">{item.type}</span>
                                    <p>{item.description}</p>
                                    <div className="software-tags">
                                        {item.tags.map((tag) => (
                                            <span key={tag}>{tag}</span>
                                        ))}
                                    </div>
                                    <VisitLink url={item.url} label="Learn more" />
                                </div>
                            </article>
                        ))}
                    </div>
                </div>

                <div className="page-cta">
                    <div>
                        <h2>Have a project in mind?</h2>
                        <p>Tell us what you need. We'll come back with a clear plan, timeline and price.</p>
                    </div>
                    <Button onClick={() => navigate('/contact')}>Start a project</Button>
                </div>
            </div>
        </section>
    );
};

export default Portfolio;
