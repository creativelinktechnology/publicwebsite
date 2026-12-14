import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import './Home.css';
import Button from '../components/ui/Button';
import ScreenshotFrame from '../components/ScreenshotFrame/ScreenshotFrame';
import Minimalism from '../components/Minimalism/Minimalism';
import Timeline from '../components/Timeline/Timeline';
import { services } from '../data/services';
import { websites, software, confidentialWebsites, confidentialSoftware } from '../data/projects';
import { company, clientLogos } from '../data/company';
import { posts } from '../data/blog';
import testimonials from '../data/testimonials';

const heroServices = [['software', 'Software'], ['web', 'Websites'], ['apps', 'Mobile apps'], ['marketing', 'Marketing']];

const selected = [
    websites.find((w) => w.name === 'Fatafat Sewa'),
    websites.find((w) => w.name === 'Yantra Legal'),
    websites.find((w) => w.name === 'TuPearl Cafe'),
    websites.find((w) => w.name === 'Global TV Khabar'),
];

const reasons = [
    ['Expertise and Specialization', 'One team for custom software, websites, mobile apps, design and marketing, so every part of your project fits together.'],
    ['Fresh Perspectives', 'We look at how your work is done today and suggest simpler ways to do it with software.'],
    ['Scalability and Flexibility', "Whether you're a small startup or a large corporation, we build systems that grow with your needs."],
    ['Resource Optimization', 'Instead of hiring and training an in-house IT team, you can rely on ours, saving both time and money.'],
];

const facts = [
    ['1.2M+', 'users have interacted with websites built by us'],
    ['$3M', "in funding raised by start-ups we've worked with"],
    [`${websites.length + confidentialWebsites}+`, 'client websites live'],
    [`${software.length + confidentialSoftware}+`, 'custom software projects'],
];

const quotes = testimonials.filter((t) => t.quote.trim());

const Hero = () => (
    <section className="hero">
        <div className="wrap hero-copy">
            <h1>
                We drive <em>growth</em> to your business
                <span className="dot" />
            </h1>
            <p>
                Unlock your brand&rsquo;s potential with our proven marketing expertise. From
                strategy to execution, we drive growth.
            </p>
            <div className="hero-actions">
                <Button href={company.whatsapp} variant="ink" target="_blank" rel="noopener noreferrer">Book a demo</Button>
                <Button href={company.tel} variant="line" aria-label={`Call us on ${company.phone}`}>Call Us</Button>
            </div>
        </div>
        <ul className="wrap hero-services">
            {heroServices.map(([id, label]) => (
                <li key={id}>
                    <Link to={`/services#${id}`}>
                        {React.createElement(services.find((x) => x.id === id).icon, { size: 22, strokeWidth: 1.6, 'aria-hidden': true })}
                        {label}
                    </Link>
                </li>
            ))}
        </ul>
    </section>
);

const Home = () => (
    <>
        <Hero />

        <section className="clients">
            <div className="wrap">
                <h2>Clients we have enjoyed working with</h2>
                <ul>
                    {clientLogos.map((c) => (
                        <li key={c.src}><img src={c.src} alt={c.alt} loading="lazy" /></li>
                    ))}
                </ul>
            </div>
        </section>

        <section className="section section-mist">
            <div className="wrap">
                <div className="head">
                    <h2>One team, from the first sketch to the daily support call</h2>
                    <p>Software is the core of what we do. Design, marketing, print and drone work sit right beside it.</p>
                </div>
                <ul className="service-index">
                    {services.map(({ id, icon, title, short }) => (
                        <li key={id}>
                            <Link to={`/services#${id}`}>
                                <span className="service-index-icon">{React.createElement(icon, { size: 22 })}</span>
                                <h3>{title}</h3>
                                <p>{short}</p>
                                <ArrowUpRight className="service-index-arrow" size={22} aria-hidden="true" />
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </section>

        <section className="section">
            <div className="wrap">
                <div className="head">
                    <h2>Work that is live and in use</h2>
                    <p>
                        Stockbrokers, law firms, logistics firms and online stores in Nepal,
                        Australia and the UAE.
                    </p>
                </div>
                <div className="work-grid">
                    {selected.map((w) => (
                        <a key={w.url} href={w.url} target="_blank" rel="noopener noreferrer" className="work-item">
                            <ScreenshotFrame image={w.image} alt={`${w.name} website`} address={new URL(w.url).hostname} />
                            <div className="work-meta">
                                <h3>{w.name}</h3>
                                <span>{w.category}</span>
                            </div>
                        </a>
                    ))}
                </div>
                <div className="work-more">
                    <Button to="/portfolio" variant="ink">View all works</Button>
                </div>
            </div>
        </section>

        <Minimalism />

        <section className="facts">
            <dl className="wrap">
                {facts.map(([value, label]) => (
                    <div key={label}>
                        <dt>{label}</dt>
                        <dd>{value}</dd>
                    </div>
                ))}
            </dl>
        </section>

        <Timeline />

        <section className="section">
            <div className="wrap why">
                <h2>Why businesses choose us as their IT partner in Nepal</h2>
                <ul>
                    {reasons.map(([title, text]) => (
                        <li key={title}>
                            <h3>{title}</h3>
                            <p>{text}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>

        {quotes.length > 0 && (
            <section className="section section-mist">
                <div className="wrap quotes">
                    {quotes.map((q) => (
                        <figure key={q.company + q.name}>
                            <blockquote>&ldquo;{q.quote}&rdquo;</blockquote>
                            <figcaption>{[q.name, q.role, q.company].filter(Boolean).join(', ')}</figcaption>
                        </figure>
                    ))}
                </div>
            </section>
        )}

        <section className="section section-mist">
            <div className="wrap">
                <div className="head">
                    <h2>Guides from our desk</h2>
                    <p>Plain advice on software development in Nepal. <Link to="/blog" className="text-link">Read the blog</Link></p>
                </div>
                <div className="guides">
                    {posts.slice(0, 3).map((p) => (
                        <Link key={p.slug} to={`/blog/${p.slug}`}>
                            <h3>{p.title}</h3>
                            <p>{p.excerpt}</p>
                            <ArrowUpRight size={22} aria-hidden="true" />
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    </>
);

export default Home;
