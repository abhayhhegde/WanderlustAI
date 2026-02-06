
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="py-6 px-8 flex justify-between items-center border-b border-stone-200 bg-white sticky top-0 z-50">
      <div className="flex items-center space-x-2">
        <span className="text-2xl font-serif font-bold tracking-tighter text-stone-900">
          WANDERLUST<span className="italic font-light">AI</span>
        </span>
      </div>
      <nav className="hidden md:flex space-x-8 text-xs font-medium tracking-widest uppercase text-stone-500">
        <a href="#" className="hover:text-stone-900 transition-colors">Journal</a>
        <a href="#" className="hover:text-stone-900 transition-colors">Destinations</a>
        <a href="#" className="hover:text-stone-900 transition-colors">About</a>
      </nav>
      <button className="px-4 py-2 border border-stone-900 text-stone-900 text-xs font-bold uppercase tracking-widest hover:bg-stone-900 hover:text-white transition-all">
        Contact
      </button>
    </header>
  );
};

export default Header;
