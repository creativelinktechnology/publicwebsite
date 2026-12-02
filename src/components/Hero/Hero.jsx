import React, { useState, useEffect } from 'react';
import './Hero.css';
import Button from '../Button/Button';
import { ArrowUpRight } from 'lucide-react';
import Ballpit from '../Ballpit/Ballpit';

const Hero = () => {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth <= 768);
        };
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    return (
        <section className="hero">
            <div className="hero-background">
                <Ballpit
                    count={isMobile ? 30 : 100} // Significantly reduce balls on mobile
                    gravity={0.5}
                    friction={0.995}
                    wallBounce={0.9}
                    followCursor={!isMobile} // Disable cursor follow on mobile
                    colors={[0x00612A, 0x145797, 0xE30A16, 0x0082D7, 0xFEF300, 0xffffff]}
                />
            </div>
            <div className="hero-content">
                <h1 className="hero-title">
                    We drive growth to <br />
                    your business <span className="title-icon"><ArrowUpRight size={64} strokeWidth={1.5} /></span>
                </h1>

                <p className="hero-subtitle">
                    Unlock your brand's potential with our proven marketing expertise. <br />
                    From strategy to execution, we drive growth.
                </p>

                <div className="hero-cta">
                    <Button
                        icon={true}
                        className="cta-btn"
                        onClick={() => { window.location.href = 'tel:+9779861202517'; }}
                        aria-label="Call us on +977 9861202517"
                    >
                        Call Us
                    </Button>
                </div>
            </div>
        </section>
    );
};

export default Hero;
