import React from 'react';
import { ScrollText, ShieldCheck, FileSignature, HeartHandshake, Briefcase, ChevronRight } from 'lucide-react';
import { SERVICE_CATEGORIES, RELATED_SERVICES } from '../constants';
import { ServiceCategory } from '../types';

const IconMap: Record<string, React.FC<any>> = {
  ScrollText,
  ShieldCheck,
  FileSignature,
  HeartHandshake,
  Briefcase
};

const ServiceCard: React.FC<{ category: ServiceCategory }> = ({ category }) => {
  const Icon = IconMap[category.iconName] || Briefcase;

  return (
    <div className="bg-white p-8 rounded-xl border border-slate-100 shadow-sm hover:shadow-lg transition-all duration-300 group">
      <div className="w-12 h-12 bg-slate-50 rounded-lg flex items-center justify-center mb-6 group-hover:bg-gold-500 group-hover:text-white transition-colors duration-300">
        <Icon className="w-6 h-6 text-slate-700 group-hover:text-white" />
      </div>
      
      <h3 className="text-2xl font-serif font-bold text-slate-900 mb-4">{category.title}</h3>
      
      <div className="space-y-4">
        {category.items.map((item) => (
          <div key={item.id} className="border-b border-slate-50 last:border-0 pb-3 last:pb-0">
            <h4 className="font-semibold text-slate-800 text-sm mb-1">{item.title}</h4>
            <p className="text-slate-500 text-sm leading-relaxed">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-gold-600 uppercase tracking-widest mb-3">Our Expertise</h2>
          <h3 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-6">Comprehensive Estate Planning</h3>
          <p className="text-slate-600 text-lg">
            We provide a full suite of legal documents and services designed to ensure your assets are protected and your wishes are honored.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 mb-12">
          {SERVICE_CATEGORIES.map((cat) => (
            <ServiceCard key={cat.id} category={cat} />
          ))}
        </div>

        {/* Related Services Section */}
        <div className="bg-slate-50 rounded-2xl p-8 md:p-12 mt-12">
          <div className="flex flex-col md:flex-row md:items-start gap-12">
            <div className="md:w-1/3">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-slate-900 text-white rounded-lg mb-6">
                <Briefcase className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-slate-900 mb-4">{RELATED_SERVICES.title}</h3>
              <p className="text-slate-600 mb-6">
                Beyond the core documents, we offer essential support services to ensure every aspect of your estate is managed correctly.
              </p>
              <a href="#contact" className="inline-flex items-center text-gold-600 font-semibold hover:text-gold-700">
                Inquire about these <ChevronRight className="w-4 h-4 ml-1" />
              </a>
            </div>
            <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {RELATED_SERVICES.items.map((item) => (
                <div key={item.id} className="bg-white p-5 rounded-lg border border-slate-100 shadow-sm">
                  <h4 className="font-bold text-slate-800 mb-2">{item.title}</h4>
                  <p className="text-sm text-slate-500">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;