import React from 'react';
import { Navbar } from './components/ui/Navbar';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Projects } from './components/sections/Projects';
import { Connect } from './components/sections/Connect';
import { Contact } from './components/sections/Contact';
import { Footer } from './components/sections/Footer';

export const App: React.FC = () => {
  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen w-full bg-background text-text-primary">
      <Navbar />
      <main>
        <Hero onContact={scrollToContact} />
        <About />
        <Projects />
        <Connect />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;
