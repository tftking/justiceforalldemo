import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Packages from './components/Packages';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AiAssistant from './components/AiAssistant';

function App() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Header />
      <main className="flex-grow">
        <Hero />
        <Services />
        <Packages />
        
        {/* About Section Placeholder (Simple text block) */}
        <section id="about" className="py-20 bg-white">
          <div className="container mx-auto px-6 flex flex-col items-center text-center">
             <h2 className="text-sm font-bold text-gold-600 uppercase tracking-widest mb-3">About Us</h2>
             <h3 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-8 max-w-2xl">
               Dedicated to Protecting Your Family's Future
             </h3>
             <p className="text-lg text-slate-600 max-w-3xl leading-relaxed">
               At EstateGuard, we believe estate planning isn't just about documents—it's about making sure your voice is heard even when you can't speak. With over 15 years of experience, we guide individuals, couples, and families through the complexities of the legal system with compassion and expertise.
             </p>
          </div>
        </section>

        <Contact />
      </main>
      <Footer />
      <AiAssistant />
    </div>
  );
}

export default App;