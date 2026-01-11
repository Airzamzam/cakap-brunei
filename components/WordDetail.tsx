'use client';

interface Example {
  en: string;
  ms: string;
  brunei: string;
}

interface WordDetailProps {
  word: string;
  definition_en: string[];
  definition_ms: string[];
  examples: Example[];
  tags: string[];
  variants: string[];
  pronunciations?: { url: string; label?: string }[];
}

export default function WordDetail({
  word,
  definition_en,
  definition_ms,
  examples,
  tags,
  variants,
  pronunciations
}: WordDetailProps) {
  return (
    <article className="word-detail">
      <div className="word-header">
        <div className="word-title-section">
          <h1 className="word-title">{word}</h1>
          {pronunciations && pronunciations.length > 0 && (
            <div className="pronunciations">
              {pronunciations.map((pronunciation, index) => (
                <button 
                  key={index}
                  className="pronunciation-button"
                  onClick={() => {
                    const audio = new Audio(pronunciation.url);
                    audio.play();
                  }}
                  aria-label={`Play pronunciation ${pronunciation.label || ''}`}
                >
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    width="18" 
                    height="18" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                    <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                  </svg>
                  {pronunciation.label && <span>{pronunciation.label}</span>}
                </button>
              ))}
            </div>
          )}
        </div>
        
        {variants.length > 0 && (
          <div className="variants">
            <span className="variants-label">Also: </span>
            {variants.map((variant, index) => (
              <span key={index} className="variant-item">
                {variant}
                {index < variants.length - 1 && ', '}
              </span>
            ))}
          </div>
        )}

        {tags.length > 0 && (
          <div className="tags">
            {tags.map((tag, index) => (
              <span key={index} className="tag">{tag}</span>
            ))}
          </div>
        )}
      </div>

      <section className="definitions-section">
        <h2 className="section-title">English Definitions</h2>
        <ul className="definition-list">
          {definition_en.map((def, index) => (
            <li key={index} className="definition-item">{def}</li>
          ))}
        </ul>
      </section>

      <section className="definitions-section">
        <h2 className="section-title">Standard Malay Definitions</h2>
        <ul className="definition-list">
          {definition_ms.map((def, index) => (
            <li key={index} className="definition-item">{def}</li>
          ))}
        </ul>
      </section>

      {examples.length > 0 && (
        <section className="examples-section">
          <h2 className="section-title">Examples</h2>
          <div className="examples-list">
            {examples.map((example, index) => (
              <div key={index} className="example-card">
                <div className="example-row">
                  <span className="example-label">Brunei:</span>
                  <span className="example-text primary">{example.brunei}</span>
                </div>
                <div className="example-row">
                  <span className="example-label">English:</span>
                  <span className="example-text">{example.en}</span>
                </div>
                <div className="example-row">
                  <span className="example-label">Malay:</span>
                  <span className="example-text">{example.ms}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <style jsx>{`
        .word-detail {
          max-width: 900px;
          margin: 0 auto;
          padding: 2rem 1rem;
        }

        .word-header {
          margin-bottom: 2.5rem;
          padding-bottom: 1.5rem;
          border-bottom: 2px solid var(--border);
        }

        .word-title-section {
          display: flex;
          align-items: center;
          gap: 1rem;
          flex-wrap: wrap;
          margin-bottom: 0.75rem;
        }

        .word-title {
          font-size: clamp(2rem, 5vw, 3rem);
          font-weight: 700;
          color: var(--text-primary);
          margin: 0;
        }

        .pronunciations {
          display: flex;
          gap: 0.5rem;
        }

        .pronunciation-button {
          display: flex;
          align-items: center;
          gap: 0.375rem;
          padding: 0.5rem 0.75rem;
          background-color: var(--accent);
          border: none;
          border-radius: 20px;
          cursor: pointer;
          font-size: 0.875rem;
          transition: background-color 0.3s ease;
        }

        .pronunciation-button:hover {
          background-color: var(--accent-hover);
        }

        .pronunciation-button:focus-visible {
          outline: 2px solid var(--text-primary);
          outline-offset: 2px;
        }

        .variants {
          font-size: 1rem;
          color: var(--text-secondary);
          margin-bottom: 0.75rem;
        }

        .variants-label {
          font-weight: 600;
        }

        .variant-item {
          font-style: italic;
        }

        .tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .tag {
          display: inline-block;
          padding: 0.375rem 0.875rem;
          background-color: rgba(255, 195, 0, 0.15);
          border: 1px solid var(--accent);
          border-radius: 20px;
          font-size: 0.8125rem;
          font-weight: 500;
          color: var(--text-primary);
        }

        .definitions-section,
        .examples-section {
          margin-bottom: 2.5rem;
        }

        .section-title {
          font-size: 1.5rem;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 1rem;
          padding-bottom: 0.5rem;
          border-bottom: 2px solid var(--accent);
        }

        .definition-list {
          list-style: none;
          padding: 0;
        }

        .definition-item {
          padding: 0.75rem 0;
          padding-left: 1.5rem;
          position: relative;
          font-size: 1.125rem;
          line-height: 1.6;
        }

        .definition-item::before {
          content: "•";
          position: absolute;
          left: 0;
          color: var(--accent);
          font-weight: bold;
          font-size: 1.5rem;
        }

        .examples-list {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .example-card {
          background-color: white;
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 1.25rem;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
          transition: box-shadow 0.3s ease;
        }

        .example-card:hover {
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }

        .example-row {
          display: grid;
          grid-template-columns: 80px 1fr;
          gap: 0.75rem;
          margin-bottom: 0.75rem;
          align-items: baseline;
        }

        .example-row:last-child {
          margin-bottom: 0;
        }

        .example-label {
          font-weight: 600;
          font-size: 0.875rem;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .example-text {
          font-size: 1rem;
          line-height: 1.6;
          color: var(--text-primary);
        }

        .example-text.primary {
          font-weight: 600;
          font-size: 1.125rem;
          color: var(--text-primary);
        }

        @media (min-width: 768px) {
          .word-detail {
            padding: 3rem 2rem;
          }

          .example-row {
            grid-template-columns: 100px 1fr;
          }
        }
      `}</style>
    </article>
  );
}
