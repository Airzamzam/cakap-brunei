'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import dictionaryEntries from '@/data/dictionary-data';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<typeof dictionaryEntries>([]);
  const [showPreview, setShowPreview] = useState(false);
  const [previewResults, setPreviewResults] = useState<typeof dictionaryEntries>([]);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setShowPreview(false);
    
    if (searchQuery.trim()) {
      const results = dictionaryEntries.filter(entry =>
        entry.word.toLowerCase().includes(searchQuery.toLowerCase()) ||
        entry.definition_en.some(def => def.toLowerCase().includes(searchQuery.toLowerCase())) ||
        entry.definition_ms.some(def => def.toLowerCase().includes(searchQuery.toLowerCase()))
      );
      setSearchResults(results);
    } else {
      setSearchResults([]);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    setSelectedIndex(-1);
    
    if (!value.trim()) {
      setSearchResults([]);
      setShowPreview(false);
      setPreviewResults([]);
    } else {
      // Live search preview
          const results = dictionaryEntries.filter(entry =>
            entry.word.toLowerCase().includes(value.toLowerCase()) ||
            entry.definition_en.some(def => def.toLowerCase().includes(value.toLowerCase())) ||
            entry.definition_ms.some(def => def.toLowerCase().includes(value.toLowerCase()))
          );
          setPreviewResults(results);
          if (results.length > 0) setShowPreview(true);
        }
      };
    
      const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex(prev => 
          prev < previewResults.length - 1 ? prev + 1 : prev
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex(prev => prev > 0 ? prev - 1 : -1);
        break;
      case 'Enter':
        if (selectedIndex >= 0) {
          e.preventDefault();
          navigateToWord(previewResults[selectedIndex].word);
        }
        break;
      case 'Escape':
        setShowPreview(false);
        setSelectedIndex(-1);
        break;
    }
  };

  const navigateToWord = (word: string) => {
    setShowPreview(false);
    router.push(`/word/${encodeURIComponent(word.toLowerCase())}`);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchInputRef.current && !searchInputRef.current.contains(event.target as Node)) {
        setShowPreview(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="homepage">
      <div className="hero-section">
        <p className="intro-text">
          Kamus Bahasa Brunei dalam talian
        </p>
        
        <form onSubmit={handleSearch} className="search-form">
          <label htmlFor="search-input" className="visually-hidden">
            Cari perkataan dalam bahasa Brunei
          </label>
          <input
            id="search-input"
            type="search"
            className="search-input"
            placeholder="Cari perkataan..."
            value={searchQuery}
            onChange={handleInputChange}
            autoComplete="off"
            autoFocus
          />
          <button type="submit" className="search-button">
            Cari
          </button>
        </form>
      </div>

      {searchResults.length > 0 && (
        <div className="results-section">
          <h2 className="results-title">
            {searchResults.length} perkataan dijumpai
          </h2>
          <ul className="results-list">
            {searchResults.map((entry, index) => (
              <li key={index}>
                <button
                  className="result-item"
                  onClick={() => {
                    router.push(`/word/${encodeURIComponent(entry.word.toLowerCase())}`);
                  }}
                >
                  <span className="result-word">{entry.word}</span>
                  <span className="result-definition">{entry.definition_en[0]}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {!searchQuery && (
        <div className="popular-words">
          <h2 className="section-heading">Perkataan Popular</h2>
          <ul className="word-grid">
            {dictionaryEntries.slice(0, 6).map((entry, index) => (
              <li key={index}>
                <button
                  className="word-card"
                  onClick={() => {
                    router.push(`/word/${encodeURIComponent(entry.word.toLowerCase())}`);
                  }}
                >
                  <span className="card-word">{entry.word}</span>
                  <span className="card-meaning">{entry.definition_en[0]}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <style jsx>{`
        .search-wrapper {
          position: relative;
          width: 100%;
        }

        .search-input {
          width: 100%;
          font-size: 1.4rem;
          padding: 1.25rem 1.5rem;
          border: 2px solid var(--border-light);
          border-radius: 10px;
          background-color: var(--white);
          color: var(--text-primary);
          font-weight: 500;
          transition: all 0.2s ease;
        }

        .search-input:focus {
          outline: none;
          border-color: var(--accent);
          box-shadow: 0 0 0 3px rgba(224, 178, 0, 0.1);
        }

        .search-preview {
          position: absolute;
          top: calc(100% + 0.5rem);
          left: 0;
          right: 0;
          background-color: var(--bg-card);
          border: 1px solid var(--border-medium);
          border-radius: 10px;
          overflow: hidden;
          z-index: 10;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }

        .preview-item {
          width: 100%;
          text-align: left;
          padding: 1rem 1.25rem;
          background-color: transparent;
          border: none;
          border-bottom: 1px solid var(--border-light);
          cursor: pointer;
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .preview-item:last-child {
          border-bottom: none;
        }

        .preview-item:hover,
        .preview-item.selected {
          background-color: rgba(224, 178, 0, 0.15);
        }

        .preview-item:focus-visible {
          outline: 2px solid var(--accent);
          outline-offset: -2px;
        }

        .preview-word {
          font-size: 1.2rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .preview-def {
          font-size: 1rem;
          color: var(--text-secondary);
          font-weight: 500;
        }

        .search-form {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          max-width: 100%;
        }

        .search-input::placeholder {
          color: #999;
          font-weight: 400;
        }

        .search-button {
          width: 100%;
          background-color: var(--accent);
          color: var(--text-primary);
          font-size: 1.3rem;
          padding: 1.25rem;
          border: none;
          border-radius: 10px;
          font-weight: 700;
          cursor: pointer;
          min-height: 60px;
          transition: background-color 0.2s ease;
        }

        .search-button:hover {
          background-color: var(--accent-hover);
        }

        .search-button:focus-visible {
          outline: 3px solid var(--text-primary);
          outline-offset: 4px;
        }

        .results-section {
          margin-top: 3rem;
        }

        .results-title {
          font-size: 1.4rem;
          margin-bottom: 1.5rem;
          color: var(--text-secondary);
          font-weight: 600;
        }

        .results-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .result-item {
          width: 100%;
          text-align: left;
          padding: 1.5rem;
          background-color: var(--bg-card);
          border: 1px solid var(--border-medium);
          border-radius: 10px;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          transition: all 0.2s ease;
        }

        .result-item:hover {
          border-color: var(--accent);
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
        }

        .result-item:focus-visible {
          outline: 3px solid var(--accent);
          outline-offset: 2px;
        }

        .result-word {
          font-size: 1.6rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .result-definition {
          font-size: 1.2rem;
          color: var(--text-secondary);
        }

        .popular-words {
          margin-top: 4rem;
        }

        .section-heading {
          font-size: 1.6rem;
          margin-bottom: 1.5rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .word-grid {
          list-style: none;
          padding: 0;
          margin: 0;
          display: grid;
          grid-template-columns: 1fr;
          gap: 1rem;
        }

        @media (min-width: 640px) {
          .word-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        .word-card {
          width: 100%;
          text-align: left;
          padding: 1.5rem;
          background-color: var(--bg-card);
          border: 1px solid var(--border-medium);
          border-radius: 10px;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          min-height: 110px;
          transition: all 0.2s ease;
        }

        .word-card:hover {
          border-color: var(--accent);
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
          background-color: rgba(224, 178, 0, 0.05);
        }

        .word-card:focus-visible {
          outline: 3px solid var(--accent);
          outline-offset: 2px;
        }

        .card-word {
          font-size: 1.6rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .card-meaning {
          font-size: 1.1rem;
          color: var(--text-secondary);
        }

        @media (min-width: 768px) {
          .hero-section {
            padding: 4rem 0 5rem;
          }

          .search-form {
            flex-direction: row;
          }

          .search-input {
            flex: 1;
          }

          .search-button {
            width: auto;
            min-width: 180px;
          }
        }
      `}</style>
    </div>
  );
}
