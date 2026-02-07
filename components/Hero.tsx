import React from 'react';
import Button from './Button';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-slate-50">
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-400/10 text-gold-600 text-xs font-bold uppercase tracking-wider mb-6">
            <span className="w-2 h-2 rounded-full bg-gold-500 animate-pulse"></span>
            Accepting New Clients
          </div>
          
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-slate-900 leading-tight mb-8">
            Secure Your Legacy. <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-600 to-gold-400">
              Protect Your Future.
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-xl leading-relaxed">
            Professional estate planning designed to give you peace of mind. We simplify wills, trusts, and healthcare directives so you can focus on what matters most.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth'})}>
              Book Consultation
            </Button>
            <Button variant="outline" size="lg" onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth'})}>
              Explore Services
            </Button>
          </div>

          <div className="mt-12 flex flex-col sm:flex-row items-start sm:items-center gap-6 text-sm text-slate-500">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-500" />
              <span>Flat-Rate Packages</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-500" />
              <span>Virtual & In-Person</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-500" />
              <span>Experienced Counsel</span>
            </div>
          </div>
        </div>
      </div>

      {/* Abstract Background Decoration */}
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/4 w-[800px] h-[800px] bg-gradient-to-br from-slate-200 to-transparent opacity-40 rounded-full blur-3xl pointer-events-none"></div>
    </section>
  );
};

export default Hero;