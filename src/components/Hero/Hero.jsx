import React, { lazy, Suspense, useState, useSyncExternalStore } from 'react';
import './Hero.css';
import Button from '../Button/Button';
import { ArrowUpRight } from 'lucide-react';

// The 3D animation is heavy, so it loads separately and only in the browser.
const Ballpit = lazy(() => import('../Ballpit/Ballpit'));
const noSubscribe = () => () => {};

const Hero = () => {
    // Read the width before the first render: Ballpit only reads its settings on mount.
    const [isMobile] = useState(() => typeof window !== 'undefined' && window.innerWidth <= 768);
    const inBrowser = useSyncExternalStore(noSubscribe, () => true, () => false);

    return (
        <section className="hero">
            <div className="hero-background">
                {inBrowser && (
                    <Suspense fallback={null}>
                        <Ballpit
                            count={isMobile ? 30 : 100} // Significantly reduce balls on mobile
                            gravity={0.5}
                            friction={0.995}
                            wallBounce={0.9}
                            followCursor={!isMobile} // Disable cursor follow on mobile
                            colors={[0x00612A, 0x145797, 0xE30A16, 0x0082D7, 0xFEF300, 0xffffff]}
                        />
                    </Suspense>
                )}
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
