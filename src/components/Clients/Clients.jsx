import React from "react";
import "./Clients.css";
import Marquee from "../Marquee/Marquee";

const clients = [
    { src: "https://broadwayinfosys.com/uploads/logo/1705900306_15549.svg", alt: "Broadway Infosys" },
    { src: "/clients/logo.png", alt: "Red Panda Network" },
    { src: "/clients/NAASA_Logo.webp", alt: "NAASA Securities" },
    { src: "/clients/khumbu.png", alt: "Khumbu Pasang Lhamu Rural Municipality" },
    { src: "/clients/logo-new.png", alt: "Siddhartha Bank" },
    { src: "/clients/images.jpeg", alt: "School crest with the motto Perseverance, Purity, Patience" },
    { src: "/clients/logo22.png", alt: "Action For Nepal" },
    { src: "/clients/logo_png-2048x508.png", alt: "Future Generation Nepal" },
    { src: "/clients/305768216_510616794400924_7530177344022637758_n-1-1.png", alt: "Axiom Nepal Pvt. Ltd." }
];

const ClientLogo = ({ src, alt }) => (
    <div className="client-logo-card">
        <img src={src} alt={alt} className="client-logo-img" />
    </div>
);

const Clients = () => {
    // Split into two rows for a more dynamic "cloud" effect
    const row1 = clients.slice(0, 5);
    const row2 = clients.slice(5);

    return (
        <section className="clients-section">
            <div className="clients-header">
                <span className="section-tag">Trusted By Industry Leaders</span>
                <h2 className="clients-title">
                    Clients we have enjoyed working with
                </h2>
            </div>

            <div className="clients-display-wrapper">
                <Marquee duration="30s" pauseOnHover={true}>
                    {row1.map((client, index) => (
                        <ClientLogo key={`r1-${index}`} {...client} />
                    ))}
                </Marquee>

                <Marquee duration="40s" reverse={true} pauseOnHover={true}>
                    {row2.map((client, index) => (
                        <ClientLogo key={`r2-${index}`} {...client} />
                    ))}
                </Marquee>
            </div>
        </section>
    );
};

export default Clients;
