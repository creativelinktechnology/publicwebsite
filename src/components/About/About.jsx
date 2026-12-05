import React from 'react';
import './About.css';
import teamImage from '../../assets/team.jpg';

const About = () => {
    return (
        <section className="about-section">
            <div className="about-container">
                <div className="about-header">
                    <h2 className="about-title">Get to know us a little more</h2>
                    <div className="about-description">
                        <p>Creative Link Technology is a software development company in Kathmandu, building custom software, websites and mobile apps.</p>
                        <p>We are dedicated to delivering real value and helping businesses in Nepal and abroad work better.</p>
                    </div>
                </div>
                <div className="about-content">
                    <div className="about-image-wrapper">
                        <img src={teamImage} alt="Software team collaborating at an IT company in Nepal" className="about-image" />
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
