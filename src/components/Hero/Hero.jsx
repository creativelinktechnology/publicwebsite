import React from 'react';
import './Hero.css';
import Button from '../Button/Button';
import { ArrowUpRight } from 'lucide-react';
import Ballpit from '../Ballpit/Ballpit';

const Hero = () => {
    return (
        <section className="hero">
            <div className="hero-background">
                <Ballpit
                    count={100}
                    gravity={0.5}
                    friction={0.995}
                    wallBounce={0.9}
                    followCursor={true}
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
                    <Button icon={true} className="cta-btn">Call Us</Button>
                </div>
            </div>
        </section>
    );
};

export default Hero;
