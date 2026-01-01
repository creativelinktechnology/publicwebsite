import React from "react";
import "./Clients.css";

const OrbitingCircles = ({
    className = "",
    children,
    reverse = false,
    duration = 20,
    delay = 10,
    radius = 50,
    path = true,
}) => {
    return (
        <>
            {path && (
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    version="1.1"
                    className="orbit-path-svg"
                    style={{
                        width: radius * 2,
                        height: radius * 2,
                    }}
                >
                    <circle
                        className="orbit-path-circle"
                        cx="50%"
                        cy="50%"
                        r={radius}
                        fill="none"
                    />
                </svg>
            )}

            <div
                style={{
                    "--duration": duration,
                    "--radius": radius,
                    "--delay": -delay,
                }}
                className={`orbit-ring ${reverse ? "reverse" : ""} ${className}`}
            >
                {React.Children.map(children, (child, index) => {
                    const count = React.Children.count(children);
                    const angle = (360 / count) * index;
                    return (
                        <div
                            style={{
                                "--angle": angle,
                            }}
                            className={`orbit-item-wrapper`}
                        >
                            {child}
                        </div>
                    );
                })}
            </div>
        </>
    );
};

const Icons = {
    slack: () => (
        <svg viewBox="0 0 24 24" fill="currentColor" className="brand-icon slack">
            <path d="M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52zM6.313 15.165a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.52v-6.315zM8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.528 2.528 0 0 1 2.521 2.52v2.522h-2.52zM8.834 6.313a2.528 2.528 0 0 1 2.521 2.521 2.528 2.528 0 0 1-2.521 2.521H2.522A2.528 2.528 0 0 1 0 8.834a2.528 2.528 0 0 1 2.522-2.521h6.312zM18.956 8.834a2.528 2.528 0 0 1 2.522-2.521A2.528 2.528 0 0 1 24 8.834a2.528 2.528 0 0 1-2.522 2.521h-2.522V8.834zM17.688 8.834a2.528 2.528 0 0 1-2.523 2.521 2.527 2.527 0 0 1-2.52-2.521V2.522A2.527 2.527 0 0 1 17.688 0a2.528 2.528 0 0 1 2.523 2.522v6.312zM15.165 18.956a2.528 2.528 0 0 1 2.523 2.52A2.528 2.528 0 0 1 15.165 24a2.527 2.527 0 0 1-2.52-2.522v-2.522h2.52zM15.165 17.688a2.527 2.527 0 0 1-2.52-2.523 2.526 2.526 0 0 1 2.52-2.52h6.313A2.527 2.527 0 0 1 24 15.165a2.528 2.528 0 0 1-2.522 2.523h-6.313z" />
        </svg>
    ),
    notion: () => (
        <svg viewBox="0 0 24 24" fill="currentColor" className="brand-icon notion">
            <path d="M4.276 3.393l13.28-1.077a2.16 2.16 0 0 1 2.333 2.02v16.142A2 2 0 0 1 18.1 22.42L6.102 23.95a2.1 2.1 0 0 1-2.355-2.062V5.15a1.868 1.868 0 0 1 2.03-1.758H4.276zM15.109 7.64L6.19 8.27v11.666l8.919-1.39V7.64zm-5.69 1.884l1.378-.204 3.017 4.542-.038-4.305 1.332-.206v6.23l-1.353.21-3.037-4.634.037 4.39-1.335.21v-6.243z" />
        </svg>
    ),
    fiverr: () => (
        <svg viewBox="0 0 24 24" fill="currentColor" className="brand-icon fiverr">
            <path d="M22.656 12.336c-.528 0-.816.336-.816.816v6.528h-3.84v-7.152c0-1.728-1.584-2.544-2.736-2.544-1.2 0-2.352.768-2.688 1.488v8.208H8.736v-10.75h3.84v1.152h.048c.576-1.008 1.776-1.584 3.024-1.584 2.88 0 5.04 1.824 5.04 4.896V12.336h1.968zm-20.976 7.344H5.52v-6.528H1.68v6.528zm0-7.728H5.52V5.424H1.68v6.528zm21.6 12.048h-7.68V22H24v-2.088h-.72v.048z" />
            <circle cx="3.6" cy="2.8" r="1.8" />
        </svg>
    ),
    openai: () => (
        <svg viewBox="0 0 24 24" fill="currentColor" className="brand-icon openai">
            <path d="M22.28 9.82a5.98 5.98 0 0 0-.51-4.91 6.05 6.05 0 0 0-6.51-2.9A6.06 6.06 0 0 0 4.98 4.18a5.98 5.98 0 0 0-4 2.9 6.05 6.05 0 0 0 .75 7.1 5.98 5.98 0 0 0 .5 4.91 6.05 6.05 0 0 0 6.52 2.9 5.98 5.98 0 0 0 8.51-2.1 6.05 6.05 0 0 0 5.77-4.2 5.99 5.99 0 0 0-3.99-2.9 6.06 6.06 0 0 0-.75-7.08zm-9.02 12.61a4.48 4.48 0 0 1-2.88-1.04l.14-.08 4.78-2.76a.8.8 0 0 0 .39-.68v-6.74l2.02 1.17a.07.07 0 0 1 .04.05v5.58a4.5 4.5 0 0 1-4.5 4.5zm-9.66-4.13a4.47 4.47 0 0 1-.53-3.01l.14.09 4.78 2.75c.25.15.52.15.78 0l5.84-3.37v2.33a.08.08 0 0 1-.03.06l-4.83 2.79a4.5 4.5 0 0 1-6.15-1.65zm1.74-10.4a4.49 4.49 0 0 1 2.37-1.98v5.68a.77.77 0 0 0 .39.68l5.81 3.35-2.02 1.17a.08.08 0 0 1-.07 0L6.2 14.1a4.5 4.5 0 0 1-.86-6.2zm16.6 3.85-5.84-3.37 2.01-1.16a.08.08 0 0 1 .07 0l4.83 2.79a4.5 4.5 0 0 1-.68 8.1v-5.67a.79.79 0 0 0-.4-.67zm2.01-3.02-.14-.09-4.77-2.78a.78.78 0 0 0-.79 0l-5.83 3.37V6.9a.07.07 0 0 1 .03-.06l4.83-2.79a4.5 4.5 0 0 1 6.67 4.66zM8.3 12.86l-2.02-1.16a.08.08 0 0 1-.03-.06V6.07a4.5 4.5 0 0 1 7.37-3.45l-.14.08-4.78 2.76a.8.8 0 0 0-.39.68v6.72z" />
        </svg>
    ),
    github: () => (
        <svg viewBox="0 0 24 24" fill="currentColor" className="brand-icon github">
            <path d="M12 0a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2 0 1.9 1.2 1.9 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8 0 3.2.9.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.5.4.9 1.1.9 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 0z" />
        </svg>
    ),
    drive: () => (
        <svg viewBox="0 0 87.3 78" className="brand-icon drive">
            <path d="m6.6 66.85 3.85 6.65c.8 1.4 1.95 2.5 3.3 3.3l13.75-23.8h-27.5c0 1.55.4 3.1 1.2 4.5z" fill="#0066da" />
            <path d="m43.65 25-13.75-23.8c-1.35.8-2.5 1.9-3.3 3.3l-25.4 44a9.06 9.06 0 0 0 -1.2 4.5h27.5z" fill="#00ac47" />
            <path d="m73.55 76.8c1.35-.8 2.5-1.9 3.3-3.3l1.6-2.75 7.65-13.25c.8-1.4 1.2-2.95 1.2-4.5h-27.502l5.852 11.5z" fill="#ea4335" />
            <path d="m43.65 25 13.75-23.8c-1.35-.8-2.9-1.2-4.5-1.2h-18.5c-1.6 0-3.15.45-4.5 1.2z" fill="#00832d" />
            <path d="m59.8 53h-32.3l-13.75 23.8c1.35.8 2.9 1.2 4.5 1.2h50.8c1.6 0 3.15-.45 4.5-1.2z" fill="#2684fc" />
            <path d="m73.4 26.5-12.7-22c-.8-1.4-1.95-2.5-3.3-3.3l-13.75 23.8 16.15 28h27.45c0-1.55-.4-3.1-1.2-4.5z" fill="#ffba00" />
        </svg>
    ),
};

const Clients = () => {
    return (
        <section className="clients-section">
            <div className="clients-container">
                <div className="orbiting-display">
                    {/* Inner Circle */}
                    <OrbitingCircles radius={60} duration={20} reverse>
                        <div className="logo-card"><Icons.openai /></div>
                        <div className="logo-card"><Icons.notion /></div>
                    </OrbitingCircles>

                    {/* Middle Circle */}
                    <OrbitingCircles radius={120} duration={30} delay={5}>
                        <div className="logo-card"><Icons.slack /></div>
                        <div className="logo-card"><Icons.fiverr /></div>
                        <div className="logo-card"><Icons.github /></div>
                    </OrbitingCircles>

                    {/* Outer Circle */}
                    <OrbitingCircles radius={190} duration={40} reverse delay={10}>
                        <div className="logo-card"><Icons.drive /></div>
                        <div className="logo-card"><Icons.openai /></div>
                        <div className="logo-card"><Icons.notion /></div>
                        <div className="logo-card"><Icons.slack /></div>
                    </OrbitingCircles>
                </div>

                <div className="clients-text">
                    <h2>Clients we have<br />enjoyed working with</h2>
                </div>
            </div>
        </section>
    );
};

export default Clients;
