'use client';

import { useState } from 'react';

interface HeaderProps {
  onSearch?: (query: string) => void;
}

export default function Header({ onSearch }: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(searchQuery);
    }
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="header-content">
          <h1 className="header-title">
            <a href="/">Cakap Brunei</a>
          </h1>
          <p className="header-subtitle">Brunei Bahasa Dictionary</p>
        </div>
        
        <form onSubmit={handleSearch} className="search-form" role="search">
          <div className="search-wrapper">
            <input
              type="search"
              className="search-input"
              placeholder="Search for a word..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search dictionary"
            />
            <button 
              type="submit" 
              className="search-button"
              aria-label="Submit search"
            >
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                width="20" 
                height="20" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
            </button>
          </div>
        </form>
      </div>

      <style jsx>{`
        .header {
          background-color: var(--bg-primary);
          border-bottom: 2px solid var(--border);
          padding: 1.5rem 1rem;
          position: sticky;
          top: 0;
          z-index: 100;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
        }

        .header-container {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .header-content {
          text-align: center;
        }

        .header-title {
          font-size: clamp(1.75rem, 4vw, 2.5rem);
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 0.25rem;
        }

        .header-title a {
          color: var(--text-primary);
          transition: color 0.3s ease;
        }

        .header-title a:hover {
          color: var(--accent);
        }

        .header-subtitle {
          font-size: 0.95rem;
          color: var(--text-secondary);
          margin: 0;
        }

        .search-form {
          width: 100%;
        }

        .search-wrapper {
          position: relative;
          max-width: 600px;
          margin: 0 auto;
        }

        .search-input {
          width: 100%;
          padding: 0.875rem 3.5rem 0.875rem 1.25rem;
          font-size: 1rem;
          border: 2px solid var(--border);
          border-radius: 50px;
          background-color: white;
          color: var(--text-primary);
          transition: all 0.3s ease;
        }

        .search-input:focus {
          outline: none;
          border-color: var(--accent);
          box-shadow: 0 0 0 3px rgba(255, 195, 0, 0.1);
        }

        .search-input::placeholder {
          color: #999;
        }

        .search-button {
          position: absolute;
          right: 0.5rem;
          top: 50%;
          transform: translateY(-50%);
          background-color: var(--accent);
          color: var(--text-primary);
          border: none;
          border-radius: 50%;
          width: 2.5rem;
          height: 2.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background-color 0.3s ease;
        }

        .search-button:hover {
          background-color: var(--accent-hover);
        }

        .search-button:focus-visible {
          outline: 2px solid var(--text-primary);
          outline-offset: 2px;
        }

        @media (min-width: 768px) {
          .header {
            padding: 2rem 1.5rem;
          }

          .header-container {
            flex-direction: row;
            align-items: center;
            justify-content: space-between;
            gap: 2rem;
          }

          .header-content {
            text-align: left;
          }

          .search-form {
            flex: 1;
            max-width: 500px;
          }
        }
      `}</style>
    </header>
  );
}
