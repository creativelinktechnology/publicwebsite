import React from 'react';
import './AboutPage.css';
import PageHeader from '../components/ui/PageHeader';
import Button from '../components/ui/Button';
import { websites, software } from '../data/projects';

const industries = [
    'Capital markets & fintech', 'NGOs & non-profits', 'Law firms', 'Travel & trekking',
    'Retail & e-commerce', 'Education', 'News & media', 'Manufacturing',
];

const values = [
    ['We learn your business first', "Good software starts with understanding the work. Before we write any code we spend time with the people who'll use it every day."],
    ['Straight answers', "Clear scope, honest timelines and prices with no surprises. If something isn't a good idea, we'll tell you."],
    ['We stay after launch', 'Launch is not the end of the job. We train your team, fix what needs fixing and keep improving the system as you grow.'],
];

const AboutPage = () => (
    <>
        <PageHeader
            title="A Kathmandu team building software that works"
            lead="Creative Link Technology is an IT company based in Bagbazar, Kathmandu. We design and build custom software, websites and mobile apps, offer drone services, and handle the marketing and design that goes with them."
        >
            <Button to="/contact">Contact us</Button>
        </PageHeader>

        <section className="section">
            <div className="wrap story">
                <h2>Who we are</h2>
                <div>
                    <p className="story-lead">
                        We started out building websites, and our clients kept bringing us bigger
                        problems: accounts spread across spreadsheets, sales leads lost in notebooks,
                        branches that couldn&rsquo;t see each other&rsquo;s numbers.
                    </p>
                    <p>
                        Solving those problems is now the core of what we do. Today we build trading
                        platforms for stockbrokers, accounting and CRM systems for NGOs and businesses,
                        POS for retail stores and learning apps for students, alongside websites for
                        clients in Nepal, Australia and the UAE.
                    </p>
                    <dl className="story-numbers">
                        <div><dt>client websites live</dt><dd>{websites.length}+</dd></div>
                        <div><dt>custom software projects</dt><dd>{software.length}+</dd></div>
                        <div><dt>countries served</dt><dd>3</dd></div>
                    </dl>
                </div>
            </div>
        </section>

        <section className="section section-mist">
            <div className="wrap">
                <div className="head"><h2>How we work with clients</h2></div>
                <ul className="values">
                    {values.map(([title, text]) => (
                        <li key={title}><h3>{title}</h3><p>{text}</p></li>
                    ))}
                </ul>
            </div>
        </section>

        <section className="section section-ink">
            <div className="wrap">
                <div className="head">
                    <h2>Industries we work in</h2>
                    <p>Visit us at Yeti Plaza, Bagbazar, or get in touch and we&rsquo;ll come to you.</p>
                </div>
                <ul className="industries">
                    {industries.map((item) => <li key={item}>{item}</li>)}
                </ul>
            </div>
        </section>
    </>
);

export default AboutPage;
