import React from 'react';
import { Check } from 'lucide-react';
import Button from './Button';
import { PACKAGES } from '../constants';

const Packages: React.FC = () => {
  return (
    <section id="packages" className="py-24 bg-slate-50 border-t border-slate-200">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-gold-600 uppercase tracking-widest mb-3">Simple Pricing</h2>
          <h3 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-6">Bundled for Your Peace of Mind</h3>
          <p className="text-slate-600">
            Choose the package that fits your stage of life. Transparent flat-rate pricing available upon consultation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {PACKAGES.map((pkg, index) => {
            const isPopular = pkg.id === 'complete';
            return (
              <div 
                key={pkg.id} 
                className={`relative flex flex-col bg-white rounded-2xl transition-all duration-300 ${
                  isPopular 
                    ? 'shadow-2xl border-2 border-gold-400 scale-105 z-10' 
                    : 'shadow-md border border-slate-100 hover:shadow-xl'
                }`}
              >
                {isPopular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gold-500 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm">
                    Most Popular
                  </div>
                )}

                <div className="p-8 pb-0 flex-1">
                  <h4 className="text-xl font-serif font-bold text-slate-900 mb-2">{pkg.title}</h4>
                  <p className="text-sm text-slate-500 mb-6 italic">Best for: {pkg.recommendedFor}</p>
                  <p className="text-slate-600 text-sm mb-8 leading-relaxed border-b border-slate-100 pb-6">
                    {pkg.description}
                  </p>

                  <ul className="space-y-4 mb-8">
                    {pkg.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <div className="mt-0.5 min-w-[1.25rem]">
                           <Check className="w-5 h-5 text-gold-500" />
                        </div>
                        <span className="text-sm text-slate-700 font-medium">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-8 pt-0 mt-auto">
                   <Button 
                    variant={isPopular ? 'primary' : 'outline'} 
                    className="w-full"
                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  >
                    Select Package
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Packages;