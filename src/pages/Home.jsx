import React from 'react';
import Hero from '../components/Hero/Hero';
import Stats from '../components/Stats/Stats';
import WhyUs from '../components/WhyUs/WhyUs';
import About from '../components/About/About';
import Clients from '../components/Clients/Clients';

const Home = () => {
    return (
        <>
            <Hero />
            <Stats />
            <WhyUs />
            <About />
            <Clients />
        </>
    );
};

export default Home;
