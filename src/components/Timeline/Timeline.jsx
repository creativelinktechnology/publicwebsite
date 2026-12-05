import React, { useEffect, useRef } from 'react';
import './Timeline.css';
import Button from '../ui/Button';
import { steps } from '../../data/services';
import { company } from '../../data/company';

// The line fills as you scroll, and each step appears when the fill reaches it.
// Without JavaScript, or with reduced motion, every step is simply shown.
const Timeline = () => {
    const listRef = useRef(null);

    useEffect(() => {
        const list = listRef.current;
        if (!list || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        let frame = 0;
        const update = () => {
            frame = 0;
            const reach = window.innerHeight * 0.65;
            const box = list.getBoundingClientRect();
            const filled = Math.min(Math.max(reach - box.top, 0), box.height);
            list.style.setProperty('--unfilled', `${box.height - filled}px`);
            list.querySelectorAll('.timeline-node').forEach((node) => {
                const reached = node.getBoundingClientRect().top <= reach;
                node.parentElement.classList.toggle('is-reached', reached);
            });
        };
        const schedule = () => {
            if (!frame) frame = requestAnimationFrame(update);
        };

        list.classList.add('is-live');
        update();
        window.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('resize', schedule);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('scroll', schedule);
            window.removeEventListener('resize', schedule);
        };
    }, []);

    return (
        <section className="section section-mist timeline-section">
            <div className="wrap">
                <div className="timeline-head">
                    <h2>How a project runs</h2>
                    <p>The same four steps whether it&rsquo;s a website, an app or a full accounting system.</p>
                </div>

                <ol className="timeline" ref={listRef}>
                    {steps.map((step, i) => (
                        <li key={step.title}>
                            <span className="timeline-node" aria-hidden="true" />
                            <div className="timeline-card">
                                <span className="timeline-step">Step {i + 1}</span>
                                <h3>{step.title}</h3>
                                <p>{step.text}</p>
                                {i === 0 && (
                                    <a href={company.whatsapp} target="_blank" rel="noopener noreferrer" className="text-link">
                                        Book the first meeting &rarr;
                                    </a>
                                )}
                            </div>
                        </li>
                    ))}
                </ol>

                <div className="timeline-cta">
                    <Button href={company.whatsapp} variant="ink" target="_blank" rel="noopener noreferrer">Book a demo</Button>
                </div>
            </div>
        </section>
    );
};

export default Timeline;
