
import React, { useState, useEffect } from 'react';
import { generateItinerary } from './geminiService';
import { SearchState, Itinerary, BudgetType } from './types';

const App: React.FC = () => {
  const [query, setQuery] = useState('');
  const [budgetType, setBudgetType] = useState<BudgetType>('Value');
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      if (saved === 'dark' || saved === 'light') return saved;
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'light';
  });

  const [state, setState] = useState<SearchState>({
    loading: false,
    error: null,
    itinerary: null
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark-mode');
    } else {
      root.classList.remove('dark-mode');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setState({ loading: true, error: null, itinerary: null });
    
    try {
      const result = await generateItinerary(query, budgetType);
      setState({ loading: false, error: null, itinerary: result });
    } catch (err: any) {
      setState({ 
        loading: false, 
        error: err.message || "An unexpected error occurred while curating your trip.", 
        itinerary: null 
      });
    }
  };

  return (
    <div className="container">
      <header>
        <div className="logo">Wanderlust <span>AI</span></div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <button className="theme-toggle" onClick={toggleTheme}>
            {theme === 'light' ? 'Dark View' : 'Light View'}
          </button>
          <div style={{ fontSize: '0.7rem', letterSpacing: '0.1em', fontWeight: 600, opacity: 0.5 }}>EDITION NO. 01</div>
        </div>
      </header>

      <main>
        <section className="hero">
          {!state.itinerary && (
            <h1>The art of meaningful travel.</h1>
          )}
          
          <div className="budget-toggle-container">
            <button 
              className={`budget-btn ${budgetType === 'Backpacker' ? 'active' : ''}`}
              onClick={() => setBudgetType('Backpacker')}
            >
              Backpacker
            </button>
            <button 
              className={`budget-btn ${budgetType === 'Value' ? 'active' : ''}`}
              onClick={() => setBudgetType('Value')}
            >
              Value Style
            </button>
          </div>

          <form className="search-form" onSubmit={handleSearch}>
            <input 
              className="search-input"
              type="text" 
              placeholder="e.g. 4 days in Kyoto, quiet temples..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              disabled={state.loading}
            />
            <button className="search-button" type="submit" disabled={state.loading}>
              {state.loading ? '...' : '→'}
            </button>
          </form>
        </section>

        {state.loading && (
          <div className="loader">
            <div className="spinner"></div>
            <p style={{ fontStyle: 'italic', color: 'var(--color-muted)' }}>Curating your bespoke itinerary...</p>
          </div>
        )}

        {state.error && (
          <div style={{ padding: '2rem', background: 'rgba(255,0,0,0.05)', border: '1px solid var(--color-border)', textAlign: 'center', marginBottom: '4rem' }}>
            <p style={{ color: '#c00' }}>{state.error}</p>
          </div>
        )}

        {state.itinerary && (
          <div className="itinerary-display">
            <div className="itinerary-header">
              <span className="info-label" style={{ marginBottom: '1rem', color: 'var(--color-accent)' }}>
                {budgetType} Curated Plan
              </span>
              <h2>{state.itinerary.title}</h2>
              <p className="itinerary-summary">{state.itinerary.summary}</p>
            </div>

            <div className="info-grid">
              <div className="info-box">
                <span className="info-label">Investment</span>
                <p style={{ fontWeight: 600 }}>{state.itinerary.costEstimate}</p>
              </div>
              <div className="info-box">
                <span className="info-label">Weather Intelligence</span>
                <p style={{ fontSize: '0.9rem' }}>{state.itinerary.weatherAdvice}</p>
              </div>
            </div>

            {/* Local Dishes Section */}
            <section className="dishes-section">
              <div style={{ textAlign: 'center' }}>
                <span className="info-label">Gastronomy</span>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', marginBottom: '2rem' }}>Must-Try Local Dishes</h3>
              </div>
              <div className="dishes-grid">
                {state.itinerary.localDishes.map((dish, i) => (
                  <div key={i} className="dish-item">
                    <span className="dish-name">{dish.name}</span>
                    <p className="dish-desc">{dish.description}</p>
                  </div>
                ))}
              </div>
            </section>

            <div className="day-grid">
              {state.itinerary.itinerary.map((day, idx) => (
                <div key={idx} className="day-card">
                  <span className="day-num">0{idx + 1}</span>
                  <h3 className="day-title">{day.day}</h3>
                  <div className="list-section">
                    <h4 className="list-title">The Agenda</h4>
                    <ul>
                      {day.activities.map((act, i) => <li key={i}>{act}</li>)}
                    </ul>
                  </div>
                  <div className="list-section">
                    <h4 className="list-title">Local Provisions</h4>
                    <ul>
                      {day.food.map((f, i) => <li key={i}>{f}</li>)}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

            <section className="hidden-gem-section">
              <div style={{ position: 'relative' }}>
                <img 
                  className="hidden-gem-img" 
                  src={`https://picsum.photos/seed/${state.itinerary.hiddenGem.name}/800/800?grayscale`} 
                  alt="Secret Spot" 
                />
                <div className="map-chip">
                  <div className="map-overlay"></div>
                  <div className="map-pin"></div>
                  <div style={{ 
                    position: 'absolute', 
                    bottom: '10px', 
                    left: '10px', 
                    fontSize: '10px', 
                    color: 'white', 
                    opacity: 0.5,
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em'
                  }}>
                    Coordinates: {state.itinerary.hiddenGem.coordinates || 'Private Location'}
                  </div>
                </div>
              </div>
              <div>
                <span className="info-label" style={{ opacity: 0.6 }}>The Curator's Choice</span>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', marginBottom: '1rem' }}>
                  {state.itinerary.hiddenGem.name}
                </h3>
                <p style={{ marginBottom: '2rem', opacity: 0.8, fontWeight: 300, lineHeight: 1.8 }}>
                  {state.itinerary.hiddenGem.description}
                </p>
                <div style={{ borderLeft: '2px solid var(--color-accent)', paddingLeft: '1.5rem' }}>
                  <p style={{ fontSize: '0.9rem', color: 'var(--color-accent)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                    Human Tip
                  </p>
                  <p style={{ fontStyle: 'italic', opacity: 0.9 }}>{state.itinerary.hiddenGem.humanTip}</p>
                </div>
              </div>
            </section>

            <section style={{ marginBottom: '6rem' }}>
              <h4 className="list-title">Essential Provisions</h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                {state.itinerary.packingList.map((item, i) => (
                  <span key={i} style={{ 
                    padding: '0.5rem 1rem', 
                    border: '1px solid var(--color-border)', 
                    fontSize: '0.75rem', 
                    textTransform: 'uppercase', 
                    letterSpacing: '0.1em',
                    backgroundColor: 'var(--color-white)'
                  }}>
                    {item}
                  </span>
                ))}
              </div>
            </section>
          </div>
        )}
      </main>

      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} Wanderlust Digital Journal — Powered by Gemini AI</p>
      </footer>
    </div>
  );
};

export default App;
