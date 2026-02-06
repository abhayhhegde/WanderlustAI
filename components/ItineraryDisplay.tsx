
import React from 'react';
import { Itinerary } from '../types';

interface ItineraryDisplayProps {
  itinerary: Itinerary;
}

const ItineraryDisplay: React.FC<ItineraryDisplayProps> = ({ itinerary }) => {
  return (
    <div className="space-y-16 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      {/* Magazine Masthead */}
      <section className="text-center max-w-4xl mx-auto space-y-6">
        <h1 className="font-serif text-5xl md:text-8xl text-stone-900 leading-tight tracking-tight">
          {itinerary.title}
        </h1>
        <div className="h-px w-24 bg-stone-900 mx-auto"></div>
        <p className="text-xl md:text-2xl text-stone-600 font-light leading-relaxed max-w-2xl mx-auto italic">
          {itinerary.summary}
        </p>
      </section>

      {/* Advisory Bar */}
      <section className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-stone-100 p-6 border border-stone-200">
          <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold text-stone-400 mb-2">Weather & Human Tip</h3>
          <p className="text-stone-700 text-sm leading-relaxed">{itinerary.weatherAdvice}</p>
        </div>
        <div className="bg-stone-900 p-6 flex flex-col justify-center">
          <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold text-stone-500 mb-2">Estimated Investment</h3>
          <p className="text-stone-50 text-2xl font-serif">{itinerary.costEstimate}</p>
        </div>
      </section>

      {/* Feature Grid: Daily Itinerary */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {itinerary.itinerary.map((item, index) => (
          <div key={index} className="flex flex-col border-t border-stone-200 pt-8 group">
            <span className="font-serif text-6xl text-stone-100 group-hover:text-stone-200 transition-colors mb-[-1.5rem] select-none">
              0{index + 1}
            </span>
            <h3 className="font-serif text-2xl text-stone-900 mb-6 relative z-10">
              {item.day}
            </h3>
            
            <div className="space-y-8 flex-grow">
              <div className="relative pl-4 border-l border-stone-200">
                <h4 className="text-[10px] uppercase tracking-widest font-bold text-stone-400 mb-3">The Agenda</h4>
                <ul className="space-y-3">
                  {item.activities.map((act, i) => (
                    <li key={i} className="text-sm text-stone-600 leading-snug">
                      {act}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-stone-50 p-4">
                <h4 className="text-[10px] uppercase tracking-widest font-bold text-stone-400 mb-2">Local Flavors</h4>
                <ul className="space-y-1">
                  {item.food.map((foodItem, i) => (
                    <li key={i} className="text-xs italic text-stone-500">
                      {foodItem}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* The Hidden Gem Feature */}
      <section className="max-w-5xl mx-auto bg-stone-50 border border-stone-200 p-10 md:p-16 relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-stone-100 rounded-full blur-3xl opacity-50"></div>
        <div className="relative z-10 flex flex-col md:flex-row gap-12 items-center">
          <div className="w-full md:w-1/3 aspect-square bg-stone-200 grayscale hover:grayscale-0 transition-all duration-700 overflow-hidden shadow-sm">
             <img src={`https://picsum.photos/seed/${itinerary.hiddenGem.name}/600/600`} alt="Secret Spot" className="w-full h-full object-cover" />
          </div>
          <div className="w-full md:w-2/3 space-y-4">
            <h4 className="text-xs uppercase tracking-[0.3em] font-bold text-stone-400">The Hidden Gem</h4>
            <h2 className="font-serif text-4xl text-stone-900">{itinerary.hiddenGem.name}</h2>
            <p className="text-stone-600 leading-relaxed font-light">{itinerary.hiddenGem.description}</p>
            <div className="pt-4 flex items-center space-x-3">
              <div className="h-px w-8 bg-stone-900"></div>
              <p className="text-sm font-bold uppercase tracking-widest text-stone-900">
                Curator's Tip: <span className="font-normal italic text-stone-500 normal-case tracking-normal">{itinerary.hiddenGem.humanTip}</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Packing & Footnote */}
      <section className="max-w-4xl mx-auto border-y border-stone-100 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="w-full md:w-1/2">
            <h4 className="font-serif text-2xl mb-6">Essential Provisions</h4>
            <div className="flex flex-wrap gap-2">
              {itinerary.packingList.map((item, i) => (
                <span key={i} className="px-3 py-1 bg-white border border-stone-200 text-stone-500 text-[10px] uppercase tracking-wider rounded-full">
                  {item}
                </span>
              ))}
            </div>
          </div>
          <div className="w-full md:w-1/3 italic text-stone-400 text-sm border-l border-stone-100 pl-6 leading-relaxed">
            "We travel not to escape life, but for life not to escape us."
            <br />
            <span className="not-italic text-[10px] uppercase tracking-widest font-bold mt-4 block">— Anonymous Explorer</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ItineraryDisplay;
