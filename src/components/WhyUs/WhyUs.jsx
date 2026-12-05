import React from 'react';
import './WhyUs.css';
import { LayoutDashboard, Users, Scaling, Layers } from 'lucide-react';

const WhyUs = () => {
    return (
        <section className="why-us-section" id="why-us">
            <div className="why-us-container">
                <div className="why-us-header">
                    <h2>Why businesses choose us as their IT partner in Nepal</h2>
                </div>

                <div className="features-grid">
                    {/* Feature 1 */}
                    <div className="feature-item">
                        <div className="feature-icon">
                            {/* Abstract 'Layout/Expertise' icon */}
                            <LayoutDashboard size={48} />
                        </div>
                        <div>
                            <h3 className="feature-title">Expertise and Specialization</h3>
                            <p className="feature-description">
                                One team for custom software, websites, mobile apps, design and marketing, so every part of your project fits together.
                            </p>
                        </div>
                    </div>

                    {/* Feature 2 */}
                    <div className="feature-item">
                        <div className="feature-icon">
                            {/* 'Circles/Perspectives' icon */}
                            <Users size={48} />
                        </div>
                        <div>
                            <h3 className="feature-title">Fresh Perspectives</h3>
                            <p className="feature-description">
                                We look at how your work is done today and suggest simpler ways to do it with software.
                            </p>
                        </div>
                    </div>

                    {/* Feature 3 */}
                    <div className="feature-item">
                        <div className="feature-icon">
                            {/* 'Scaling/Growth' icon */}
                            <Scaling size={48} />
                        </div>
                        <div>
                            <h3 className="feature-title">Scalability and Flexibility</h3>
                            <p className="feature-description">
                                Whether you're a small startup or a large corporation, we build systems that grow with your needs.
                            </p>
                        </div>
                    </div>

                    {/* Feature 4 */}
                    <div className="feature-item">
                        <div className="feature-icon">
                            {/* 'Grid/Resource' icon */}
                            <Layers size={48} />
                        </div>
                        <div>
                            <h3 className="feature-title">Resource Optimization</h3>
                            <p className="feature-description">
                                Instead of hiring and training an in-house IT team, you can rely on ours, saving both time and money.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyUs;
