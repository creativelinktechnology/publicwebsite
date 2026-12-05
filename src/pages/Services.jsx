import React from 'react';
import './Services.css';
import PageHeader from '../components/ui/PageHeader';
import Button from '../components/ui/Button';
import { services, steps } from '../data/services';

const Services = () => (
    <>
        <PageHeader
            title="Software, web, apps and drones in Nepal"
            lead="We handle software, website and mobile app development in Nepal: the systems businesses run on and the websites and apps their customers use, then help get the word out."
        >
            <Button to="/contact">Talk to us</Button>
        </PageHeader>

        <section className="section">
            <div className="wrap">
                {services.map(({ id, icon, title, text, points }) => (
                    <article key={id} id={id} className="service-block">
                        <div className="service-block-title">
                            <span>{React.createElement(icon, { size: 26 })}</span>
                            <h2>{title}</h2>
                        </div>
                        <div>
                            <p>{text}</p>
                            <ul>
                                {points.map((p) => <li key={p}>{p}</li>)}
                            </ul>
                        </div>
                    </article>
                ))}
            </div>
        </section>

        <section className="section section-mist">
            <div className="wrap">
                <div className="head">
                    <h2>How we work</h2>
                    <p>The same four steps whether it&rsquo;s a website, an app or a full accounting system.</p>
                </div>
                <ol className="steps">
                    {steps.map((s, i) => (
                        <li key={s.title}>
                            <span>Step {i + 1}</span>
                            <h3>{s.title}</h3>
                            <p>{s.text}</p>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    </>
);

export default Services;
