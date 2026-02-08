import React from 'react';
import { Scale } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-900">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <Scale className="w-6 h-6 text-gold-500" />
              <span className="text-xl font-serif font-bold text-white">EstateGuard</span>
            </div>
            <p className="max-w-xs text-sm leading-relaxed mb-6">
              Providing clarity and peace of mind through comprehensive estate planning services. Your legacy is our priority.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4 uppercase text-xs tracking-wider">Services</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-gold-500 transition-colors">Wills</a></li>
              <li><a href="#" className="hover:text-gold-500 transition-colors">Trusts</a></li>
              <li><a href="#" className="hover:text-gold-500 transition-colors">Powers of Attorney</a></li>
              <li><a href="#" className="hover:text-gold-500 transition-colors">Healthcare Directives</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4 uppercase text-xs tracking-wider">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-gold-500 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-gold-500 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-gold-500 transition-colors">Disclaimer</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row justify-between items-center text-xs">
          <p>&copy; {new Date().getFullYear()} EstateGuard Legal Services. All rights reserved.</p>
          <p className="mt-2 md:mt-0 italic opacity-60">Attorney Advertising. Prior results do not guarantee a similar outcome.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;