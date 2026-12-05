import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Code, Globe, Smartphone, Drone, Megaphone, PenTool, Printer } from 'lucide-react';
import './Page.css';
import './Services.css';
import Button from '../components/Button/Button';

const services = [
    {
        icon: Code,
        title: 'Software Development',
        text: 'Custom software for the way your organisation works: accounting, CRM, ERP, POS, trading platforms and internal tools. We take it from requirements through to deployment, training and support.',
        points: ['Accounting & finance systems', 'CRM and lead management', 'POS and inventory', 'Trading & fintech platforms'],
    },
    {
        icon: Globe,
        title: 'Web Development',
        text: 'Fast, well-built websites for companies, law firms, travel operators, media houses and online stores, with content you can update yourself.',
        points: ['Corporate websites', 'E-commerce', 'News & media portals', 'Booking and enquiry flows'],
    },
    {
        icon: Smartphone,
        title: 'App Development',
        text: 'Android and iOS apps, from learning platforms and loyalty apps to trading and wellness apps. We also maintain and support apps that are already live.',
        points: ['Android & iOS', 'Learning & LMS apps', 'Loyalty and member apps', 'Ongoing app support'],
    },
    {
        icon: Drone,
        title: 'Drone Technology',
        text: 'Aerial photography, video and mapping for projects where the view from above matters, such as construction sites, tourism, events and land surveys.',
        points: ['Aerial photo & video', 'Mapping & surveys', 'Site progress monitoring', 'Tourism & event coverage'],
    },
    {
        icon: Megaphone,
        title: 'Digital Marketing',
        text: 'Social media, search and paid campaigns that bring in real enquiries, with plain reporting on what is working.',
        points: ['Social media management', 'SEO', 'Paid ads', 'Content'],
    },
    {
        icon: PenTool,
        title: 'Graphic Design & Branding',
        text: 'Logos, brand identity and marketing material that look consistent everywhere your customers see you.',
        points: ['Logo & identity', 'Brand guidelines', 'Social creatives', 'Brochures & reports'],
    },
    {
        icon: Printer,
        title: 'Printing Services',
        text: 'Business cards, brochures, banners and branded stationery, designed and printed under one roof.',
        points: ['Business stationery', 'Brochures & catalogues', 'Banners & signage', 'Event material'],
    },
];

const steps = [
    { title: 'Understand', text: 'We sit with your team to learn how the work is done today and what needs to change.' },
    { title: 'Plan', text: 'You get a written scope, timeline and quote before any work starts.' },
    { title: 'Build', text: 'We build in short stages and show you working progress along the way.' },
    { title: 'Support', text: 'After launch we train your staff and stay on hand for updates and fixes.' },
];

const Services = () => {
    const navigate = useNavigate();

    return (
        <section className="page services-page">
            <div className="page-container">
                <header className="page-intro">
                    <div>
                        <span className="section-tag">Services</span>
                        <h1 className="page-title">
                            Software, web, apps and <span>drones</span> in Nepal
                        </h1>
                    </div>
                    <p className="page-lead">
                        We handle software, website and mobile app development in Nepal: the systems businesses run on and the websites and apps their
                        customers use, then help get the word out. Pick one service or bring us the
                        whole project.
                    </p>
                </header>

                <div className="services-grid">
                    {services.map(({ icon, title, text, points }, i) => (
                        <article key={title} className={`service-card${i === 0 ? ' service-card-main' : ''}${i === services.length - 1 ? ' service-card-wide' : ''}`}>
                            <div className="service-card-top">
                                <span className="service-icon">
                                    {React.createElement(icon, { size: 26, strokeWidth: 2 })}
                                </span>
                                <span className="service-number">{String(i + 1).padStart(2, '0')}</span>
                            </div>
                            <h2>{title}</h2>
                            <p>{text}</p>
                            <ul>
                                {points.map((p) => (
                                    <li key={p}>{p}</li>
                                ))}
                            </ul>
                        </article>
                    ))}
                </div>

                <div className="page-section">
                    <div className="section-heading">
                        <h2>How we work</h2>
                        <p>The same four steps whether it's a website, an app or a full accounting system.</p>
                    </div>
                    <div className="steps-grid">
                        {steps.map((s, i) => (
                            <div key={s.title} className="step">
                                <span className="step-number">{i + 1}</span>
                                <h3>{s.title}</h3>
                                <p>{s.text}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="page-cta">
                    <div>
                        <h2>Not sure which service you need?</h2>
                        <p>Tell us the problem and we'll suggest the simplest way to solve it.</p>
                    </div>
                    <Button onClick={() => navigate('/contact')}>Talk to us</Button>
                </div>
            </div>
        </section>
    );
};

export default Services;
