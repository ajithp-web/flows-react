import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/main.scss';

import Hero from './components/Hero';
import Features from './components/Features';
import CTA from './components/CTA';
import Footer from './components/Footer';

import 'bootstrap/dist/js/bootstrap.bundle.min.js';

function App() {
  return (
    <div>
      <Hero />
      <Features />
      <CTA />
      <Footer />
    </div>
  );
}

export default App;