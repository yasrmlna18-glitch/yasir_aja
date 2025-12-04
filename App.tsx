import React from 'react';
import Hero from './components/Hero';
import KnowledgeSteps from './components/KnowledgeSteps';
import MagicBook from './components/MagicBook';
import DreamSky from './components/DreamSky';
import Footer from './components/Footer';

function App() {
  return (
    <main className="bg-night-sky min-h-screen text-white selection:bg-star-gold selection:text-night-sky">
      <Hero />
      <KnowledgeSteps />
      <MagicBook />
      <DreamSky />
      <Footer />
    </main>
  );
}

export default App;