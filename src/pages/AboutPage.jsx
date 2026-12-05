import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Page.css';
import './AboutPage.css';
import Button from '../components/Button/Button';
import teamImage from '../assets/team.jpg';
import { websites, software } from '../data/projects';

const industries = [
    'Capital markets & fintech',
    'NGOs & non-profits',
    'Law firms',
    'Travel & trekking',
    'Retail & e-commerce',
    'Education',
    'News & media',
    'Manufacturing',
];

const values = [
    {
        title: 'We learn your business first',
        text: "Good software starts with understanding the work. Before we write any code we spend time with the people who'll use it every day.",
    },
    {
        title: 'Straight answers',
        text: "Clear scope, honest timelines and prices with no surprises. If something isn't a good idea, we'll tell you.",
    },
    {
        title: 'We stay after launch',
        text: 'Launch is not the end of the job. We train your team, fix what needs fixing and keep improving the system as you grow.',
    },
];

const AboutPage = () => {
    const navigate = useNavigate();

    return (
        <section className="page about-page">
            <div className="page-container">
                <header className="page-intro">
                    <div>
                        <span className="section-tag">About Us</span>
                        <h1 className="page-title">
                            A Kathmandu team building <span>software that works</span>
                        </h1>
                    </div>
                    <p className="page-lead">
                        Creative Link Technology is an IT company based in Bagbazar, Kathmandu. We design
                        and build custom software, websites and mobile apps, offer drone services, and
                        handle the marketing and design that goes with them.
                    </p>
                </header>

                <div className="about-story">
                    <div className="about-story-image">
                        <img src={teamImage} alt="The Creative Link team at work" />
                    </div>
                    <div className="about-story-text">
                        <h2>Who we are</h2>
                        <p>
                            We started out building websites, and our clients kept bringing us bigger
                            problems: accounts spread across spreadsheets, sales leads lost in
                            notebooks, branches that couldn't see each other's numbers. Solving those
                            problems is now the core of what we do.
                        </p>
                        <p>
                            Today we build trading platforms for stockbrokers, accounting and CRM
                            systems for NGOs and businesses, POS for retail stores and learning apps for
                            students, alongside websites for clients in Nepal and Australia.
                        </p>
                        <div className="about-numbers">
                            <div>
                                <strong>{websites.length}+</strong>
                                <span>client websites live</span>
                            </div>
                            <div>
                                <strong>{software.length}+</strong>
                                <span>custom software projects</span>
                            </div>
                            <div>
                                <strong>2</strong>
                                <span>countries served</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="page-section">
                    <div className="section-heading">
                        <h2>How we work with clients</h2>
                    </div>
                    <div className="values-grid">
                        {values.map((v, i) => (
                            <div key={v.title} className="value-item">
                                <span className="value-number">{String(i + 1).padStart(2, '0')}</span>
                                <h3>{v.title}</h3>
                                <p>{v.text}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="industries-block">
                    <h2>Industries we work in</h2>
                    <div className="industries-list">
                        {industries.map((item) => (
                            <span key={item}>{item}</span>
                        ))}
                    </div>
                </div>

                <div className="page-cta">
                    <div>
                        <h2>Let's talk about your project</h2>
                        <p>Visit us at Yeti Plaza, Bagbazar, or get in touch and we'll come to you.</p>
                    </div>
                    <Button onClick={() => navigate('/contact')}>Contact us</Button>
                </div>
            </div>
        </section>
    );
};

export default AboutPage;
