import React from 'react';
import Hero from '../components/Hero';
import Features from '../components/Features';
import Destinations from '../components/Destinations';
import Steps from '../components/Steps';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';
import CTA from '../components/CTA';

const Home = () => {
  return (
    <div>
      <Hero />
      <Features />
      <Destinations />
      <Steps />
      <Testimonials />
      <FAQ />
      <CTA />
    </div>
  );
};

export default Home;



