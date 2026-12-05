import React from 'react';
import './Contact.css';
import { Phone, Mail, MapPin, Facebook } from 'lucide-react';

const Contact = () => {
    return (
        <section className="contact-page">
            <div className="contact-container">
                <div className="contact-header">
                    <h1 className="contact-title">Get in Touch</h1>
                    <p className="contact-subtitle">Talk to our IT team in Kathmandu about your software, website or mobile app.</p>
                </div>

                <div className="contact-wrapper">
                    <div className="contact-info-grid">
                        {/* Phone */}
                        <div className="contact-card">
                            <div className="card-icon-box">
                                <Phone size={28} strokeWidth={1.5} />
                            </div>
                            <div className="card-content">
                                <h3>Phone</h3>
                                <div className="card-details">
                                    <p><a href="tel:+9779861202517">+977 9861202517</a></p>
                                </div>
                            </div>
                        </div>

                        {/* Email */}
                        <div className="contact-card">
                            <div className="card-icon-box">
                                <Mail size={28} strokeWidth={1.5} />
                            </div>
                            <div className="card-content">
                                <h3>Email</h3>
                                <div className="card-details">
                                    <p><a href="mailto:manish@creativelinktechnology.com">manish@creativelinktechnology.com</a></p>
                                </div>
                            </div>
                        </div>

                        {/* Address */}
                        <div className="contact-card">
                            <div className="card-icon-box">
                                <MapPin size={28} strokeWidth={1.5} />
                            </div>
                            <div className="card-content">
                                <h3>Address</h3>
                                <div className="card-details">
                                    <p>Yeti Plaza, Bagbazar</p>
                                    <p>Kathmandu, Nepal</p>
                                </div>
                            </div>
                        </div>

                        {/* Social */}
                        <a href="https://www.facebook.com/creativelinkpvtltd" target="_blank" rel="noopener noreferrer" className="contact-card social-link">
                            <div className="card-icon-box">
                                <Facebook size={28} strokeWidth={1.5} />
                            </div>
                            <div className="card-content">
                                <h3>Facebook</h3>
                                <div className="card-details">
                                    <p>@creativelinkpvtltd</p>
                                </div>
                            </div>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
