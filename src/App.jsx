import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Slides from './components/Slides';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen font-sans bg-slate-50 text-slate-900 selection:bg-hotel-green-200 selection:text-hotel-green-900">
      <Header />
      <main>
        <Hero />
        <Slides />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
