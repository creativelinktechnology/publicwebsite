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

        const nodes = [...list.querySelectorAll('.timeline-node')];
        let frame = 0;
        let last = -1;
        const update = () => {
            frame = 0;
            // Read the whole layout first, then write, so the browser lays out once per frame.
            const reach = window.innerHeight * 0.85;
            const box = list.getBoundingClientRect();
            const unfilled = Math.round(box.height - Math.min(Math.max(reach - box.top, 0), box.height));
            const reached = nodes.map((node) => node.getBoundingClientRect().top <= reach);

            if (unfilled === last) return;
            last = unfilled;
            list.style.setProperty('--unfilled', `${unfilled}px`);
            nodes.forEach((node, i) => node.parentElement.classList.toggle('is-reached', reached[i]));
        };
        const schedule = () => {
            if (!frame) frame = requestAnimationFrame(update);
        };
        const stop = () => {
            window.removeEventListener('scroll', schedule);
            window.removeEventListener('resize', schedule);
        };
        // Only follow the scroll while the timeline is near the screen.
        const watcher = new IntersectionObserver(([entry]) => {
            stop();
            schedule();
            if (entry.isIntersecting) {
                window.addEventListener('scroll', schedule, { passive: true });
                window.addEventListener('resize', schedule);
            }
        }, { rootMargin: '200px 0px' });

        list.classList.add('is-live');
        update();
        watcher.observe(list);
        return () => {
            cancelAnimationFrame(frame);
            watcher.disconnect();
            stop();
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
