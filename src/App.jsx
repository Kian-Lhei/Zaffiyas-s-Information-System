import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ImageCarousel from './components/ImageCarousel';
import Menu from './components/Menu';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './App.css'; // Import component specific styles

function App() {
  return (
    <div className="app">
      <Header />
      <Hero />
      <ImageCarousel />
      <Menu />
      <About />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
