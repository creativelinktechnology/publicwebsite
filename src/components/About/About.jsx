import React from 'react';
import './About.css';
import teamImage from '../../assets/team.png';

const About = () => {
    return (
        <section className="about-section">
            <div className="about-container">
                <div className="about-header">
                    <h2 className="about-title">Get to know us a little more</h2>
                    <div className="about-description">
                        <p>Our approach combines strategic thinking with innovative tactics to drive tangible results and achieve our clients' goals.</p>
                        <p>We are dedicated to delivering exceptional value and helping businesses thrive in the ever-evolving marketplace.</p>
                    </div>
                </div>
                <div className="about-content">
                    <div className="about-image-wrapper">
                        <img src={teamImage} alt="Marketing team collaborating" className="about-image" />
                    </div>
                    <div className="about-card">
                        <h3 className="card-title">#1 Team!</h3>
                        <p className="card-text">
                            We've helped hundreds of partners, ranging from startups to medium-sized businesses to achieve their goals. And stellar feedback — is our reward!
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
