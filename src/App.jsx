import React from 'react';
import Header from './components/common/Header';
import Hero from './components/common/Hero';
import About from './components/common/About';
import Skills from './components/common/Skills';
import Projects from './components/common/Projects';
import Contact from './components/common/Contact';
import Footer from './components/common/Footer';
import ScrollToTop from './components/common/ScrollToTop';
import './styles/globals.css';

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}

export default App;