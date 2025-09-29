import React from 'react';
import Navbar from '../../components/layout/Navbar';
import Hero from '../../components/portfolio/Hero';
import About from '../../components/portfolio/About';
import Projects from '../../components/portfolio/Projects';
import Skills from '../../components/portfolio/Skills';
import Experience from '../../components/portfolio/Experience';
import Contact from '../../components/portfolio/Contact';
import Footer from '../../components/layout/Footer';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;