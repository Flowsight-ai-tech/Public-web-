import React from 'react';
import Hero from './components/Hero';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import SocialProof from './components/SocialProof';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import Story from './components/Story';
import Waitlist from './components/Waitlist';
import Navbar from './components/Navbar';

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <SocialProof />
      <Features />
      <HowItWorks />
      <Pricing />
      <Story />
      <FAQ />
      <Waitlist />
      
      {/* Footer */}
      <footer className="border-t border-white/10 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-3">
              <img src="/logo.svg" alt="Flowsight AI" className="h-10 w-10" />
              <span className="font-semibold text-lg">Flowsight AI</span>
            </div>
            <p className="text-slate-400 text-sm">
              © 2026 Flowsight AI. Making AI deployment simple for small teams.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;

