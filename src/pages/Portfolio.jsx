import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import './Portfolio.css';
import PageHeader from '../components/ui/PageHeader';
import Button from '../components/ui/Button';
import ScreenshotFrame from '../components/ScreenshotFrame/ScreenshotFrame';
import { websites, software } from '../data/projects';

const domainOf = (url) => url.replace(/^https?:\/\//, '').replace(/\/$/, '');

const Portfolio = () => (
    <>
        <PageHeader
            title="Work that's live and in use every day"
            lead="Websites for brokers, law firms, travel companies and media houses, and the software behind trading platforms, NGOs, retail stores and schools."
        >
            <Button to="/contact">Start a project</Button>
        </PageHeader>

        <section className="section">
            <div className="wrap">
                <div className="head">
                    <h2>Custom software</h2>
                    <p>Systems built around how each client actually works: accounting, CRM, trading, retail and learning.</p>
                </div>
                {software.map((item) => (
                    <article key={item.client + item.name} className="case">
                        <div className="case-shot">
                            <ScreenshotFrame image={item.image} alt={`${item.name} for ${item.client}`} />
                        </div>
                        <div className="case-info">
                            <span className="case-client">{item.client}</span>
                            <h3>{item.name}</h3>
                            <p>{item.description}</p>
                            <ul>
                                {item.tags.map((tag) => <li key={tag}>{tag}</li>)}
                            </ul>
                            {item.url && (
                                <a href={item.url} target="_blank" rel="noopener noreferrer" className="text-link">
                                    Learn more <ArrowUpRight size={16} />
                                </a>
                            )}
                        </div>
                    </article>
                ))}
            </div>
        </section>

        <section className="section section-mist">
            <div className="wrap">
                <div className="head">
                    <h2>Websites</h2>
                    <p>{websites.length} sites designed and developed for clients in Nepal and Australia.</p>
                </div>
                <div className="sites">
                    {websites.map((site) => (
                        <a key={site.url} href={site.url} target="_blank" rel="noopener noreferrer" className="site">
                            <ScreenshotFrame image={site.image} alt={`${site.name} website`} address={domainOf(site.url)} />
                            <h3>{site.name}</h3>
                            <span>{site.category}</span>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    </>
);

export default Portfolio;
