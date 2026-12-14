import React from 'react';
import './Portfolio.css';
import PageHeader from '../components/ui/PageHeader';
import Button from '../components/ui/Button';
import ScreenshotFrame from '../components/ScreenshotFrame/ScreenshotFrame';
import ProjectCase from '../components/ProjectCase/ProjectCase';
import Confidential from '../components/Confidential/Confidential';
import { websites, software, confidentialWebsites } from '../data/projects';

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
                    <p>
                        Systems built around how each client actually works: accounting, CRM, trading, retail and learning.{' '}
                        <a href="#confidential" className="text-link">See the locked projects</a>
                    </p>
                </div>
                {software.map((item) => <ProjectCase key={item.client + item.name} item={item} />)}
            </div>
        </section>

        <Confidential />

        <section className="section section-mist">
            <div className="wrap">
                <div className="head">
                    <h2>Websites</h2>
                    <p>{websites.length + confidentialWebsites} sites designed and developed for clients in Nepal, Australia and the UAE.</p>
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
