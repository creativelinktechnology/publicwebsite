import React from 'react';
import './Minimalism.css';

// Each panel starts as a busy screen. Hover, tap or keyboard focus strips it
// back to what the visitor actually needs.
const panels = [
    {
        type: 'web',
        title: 'Web',
        busy: 'Menus, banners, pop-ups and side columns all asking for attention.',
        calm: 'One clear message, one next step.',
    },
    {
        type: 'app',
        title: 'App',
        busy: 'Every feature squeezed onto the first screen.',
        calm: 'The task you came for, within thumb reach.',
    },
];

const blocks = Array.from({ length: 12 }, (_, i) => i);

const Minimalism = () => (
    <section className="section minimal">
        <div className="wrap">
            <h2>
                Minimalism is what we follow, whether it&rsquo;s web or app
                <span className="dot" />
            </h2>
            <p className="minimal-hint">Hover or tap a screen to clear it.</p>

            <div className="minimal-grid">
                {panels.map((p) => (
                    <div key={p.type} className={`minimal-panel minimal-${p.type}`} tabIndex={0}>
                        <div className="mock" aria-hidden="true">
                            {blocks.map((i) => <i key={i} />)}
                        </div>
                        <h3>{p.title}</h3>
                        <div className="minimal-caption">
                            <p>{p.busy}</p>
                            <p>{p.calm}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

export default Minimalism;
