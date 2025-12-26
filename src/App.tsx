import { useRef } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Features from './components/Features';
import StackedFeatures from './components/TaxResearch';
import UseCases from './components/UseCases';
import CTA from './components/CTA';
import Footer from './components/Footer.tsx';
import Video from './components/Video.tsx';
import SmoothScroll from './components/SmoothScroll.tsx';


const SignalsHQRedesign = () => {
  const cardsRef = useRef(null);

  return (
    <SmoothScroll>
    <div className="bg-linear-to-b from-slate-950 via-gray-950 to-slate-950 text-white min-h-screen">
      <Navigation />
      <Hero />
      <Video />
      <Stats />
      <section ref={cardsRef}>
        <Features />
      </section>
      <section>
        <StackedFeatures />
      </section>
      <UseCases />
      <CTA />
      <Footer />
    </div>
    </SmoothScroll>
  );
};

export default SignalsHQRedesign;