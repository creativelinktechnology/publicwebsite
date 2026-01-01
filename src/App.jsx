import React from 'react';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Stats from './components/Stats/Stats';
import WhyUs from './components/WhyUs/WhyUs';
import About from './components/About/About';
import Clients from './components/Clients/Clients';
import Footer from './components/Footer/Footer';

function App() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Stats />
      <WhyUs />
      <About />
      <Clients />
      <Footer />
    </main>
  );
}

export default App;
