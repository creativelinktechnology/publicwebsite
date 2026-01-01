import React from 'react';
import './Marquee.css';

const Marquee = ({
    children,
    reverse = false,
    pauseOnHover = false,
    className = '',
    duration = '20s',
}) => {
    return (
        <div
            className={`marquee-container ${pauseOnHover ? 'pause-on-hover' : ''} ${className}`}
            style={{ '--duration': duration }}
        >
            <div className={`marquee-content animate-scroll ${reverse ? 'reverse' : ''}`}>
                {children}
            </div>
            {/* Duplicate content for seamless loop */}
            <div className={`marquee-content animate-scroll ${reverse ? 'reverse' : ''}`} aria-hidden="true">
                {children}
            </div>
        </div>
    );
};

export default Marquee;
