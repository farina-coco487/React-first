import React, { useState } from 'react';
import { Menu, X, Hotel } from 'lucide-react';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Accueil', href: '#' },
    { name: 'Tarifs', href: '#tarifs' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <header className="fixed w-full top-0 z-50 bg-white/90 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center gap-2">
            <Hotel className="h-8 w-8 text-hotel-green-600" />
            <span className="font-bold text-2xl text-slate-900">Émeraude<span className="text-hotel-green-600">Hôtel</span></span>
          </div>
          
          <nav className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-slate-600 hover:text-hotel-green-600 transition-colors duration-300 font-medium"
              >
                {link.name}
              </a>
            ))}
            <button className="bg-hotel-green-600 hover:bg-hotel-green-700 text-white px-6 py-2 rounded-full font-medium transition-all transform hover:scale-105 shadow-md">
              Réserver
            </button>
          </nav>

          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 hover:text-hotel-green-600 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 absolute w-full shadow-lg">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="block px-3 py-2 text-base font-medium text-slate-700 hover:text-hotel-green-600 hover:bg-hotel-green-50 rounded-md"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <div className="px-3 py-2">
              <button className="w-full text-center bg-hotel-green-600 block px-3 py-3 text-base font-medium text-white hover:bg-hotel-green-700 rounded-md shadow">
                Réserver Maintenant
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
