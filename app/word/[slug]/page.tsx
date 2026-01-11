'use client';

import { useParams, useRouter } from 'next/navigation';
import dictionaryEntries from '@/data/dictionary-data';

export default function WordPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;
  
  const word = dictionaryEntries.find(
    entry => entry.word.toLowerCase() === decodeURIComponent(slug).toLowerCase()
  );

  if (!word) {
    return (
      <div className="not-found">
        <h1>Perkataan tidak dijumpai</h1>
        <p>Maaf, perkataan yang anda cari tidak wujud dalam kamus.</p>
        <button onClick={() => router.push('/')} className="back-button">
          Kembali ke halaman utama
        </button>
        
        <style jsx>{`
          .not-found {
            text-align: center;
            padding: 4rem 1rem;
          }

          .not-found h1 {
            font-size: 2rem;
            margin-bottom: 1.5rem;
          }

          .not-found p {
            font-size: 1.2rem;
            color: var(--text-secondary);
            margin-bottom: 2rem;
          }

          .back-button {
            background-color: var(--accent);
            color: var(--text-primary);
            font-size: 1.2rem;
            padding: 1.25rem 2rem;
            border: none;
            border-radius: 8px;
            font-weight: 700;
            cursor: pointer;
            min-height: 56px;
          }

          .back-button:hover {
            background-color: var(--accent-hover);
          }
        `}</style>
      </div>
    );
  }

  return (
    <article className="word-page">
      <button onClick={() => router.back()} className="back-link">
        ← Kembali
      </button>

      <header className="word-header">
        <h1 className="word-title">{word.word}</h1>
        
        {word.variants.length > 0 && (
          <div className="variants-section">
            <span className="variants-label">Juga ditulis: </span>
            <span className="variants-list">{word.variants.join(', ')}</span>
          </div>
        )}

        {word.tags.length > 0 && (
          <div className="tags-section">
            {word.tags.map((tag, index) => (
              <span key={index} className="tag">{tag}</span>
            ))}
          </div>
        )}
      </header>

      <section className="meanings-section">
        <h2 className="section-heading">Bahasa Melayu</h2>
        <ul className="meanings-list">
          {word.definition_ms.map((def, index) => (
            <li key={index} className="meaning-item">{def}</li>
          ))}
        </ul>
      </section>

      <section className="meanings-section">
        <h2 className="section-heading">English</h2>
        <ul className="meanings-list">
          {word.definition_en.map((def, index) => (
            <li key={index} className="meaning-item">{def}</li>
          ))}
        </ul>
      </section>

      {word.examples.length > 0 && (
        <section className="examples-section">
          <h2 className="section-heading">Contoh Penggunaan</h2>
          <div className="examples-container">
            {word.examples.map((example, index) => (
              <div key={index} className="example-block">
                <div className="example-number">{index + 1}</div>
                <div className="example-content">
                  <p className="example-brunei">
                    <strong>Brunei:</strong> {example.brunei}
                  </p>
                  <p className="example-translation">
                    <strong>Melayu:</strong> {example.ms}
                  </p>
                  <p className="example-translation">
                    <strong>English:</strong> {example.en}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <style jsx>{`
        .word-page {
          max-width: 900px;
          margin: 0 auto;
          padding: 0;
        }

        .back-link {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 1rem;
          font-weight: 600;
          color: var(--text-secondary);
          margin-bottom: 2.5rem;
          padding: 0;
          background-color: transparent;
          border: none;
          cursor: pointer;
          text-decoration: none;
          transition: color 0.2s ease;
        }

        .back-link:hover {
          color: var(--accent);
        }

        .back-link:focus-visible {
          outline: 2px solid var(--accent);
          outline-offset: 4px;
          border-radius: 4px;
        }

        .word-header {
          margin-bottom: 3.5rem;
          padding-bottom: 2.5rem;
          border-bottom: 1px solid var(--border-light);
        }

        .word-title {
          font-size: 2.5rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 1.25rem;
          line-height: 1.2;
        }

        @media (min-width: 768px) {
          .word-title {
            font-size: 3rem;
          }
        }

        @media (min-width: 1024px) {
          .word-title {
            font-size: 3.5rem;
          }
        }

        .variants-section {
          font-size: 1.1rem;
          margin-bottom: 1.25rem;
          color: var(--text-secondary);
        }

        .variants-label {
          font-weight: 600;
          color: var(--text-primary);
        }

        .variants-list {
          font-style: italic;
          color: var(--text-secondary);
        }

        .tags-section {
          display: flex;
          flex-wrap: wrap;
          gap: 0.625rem;
        }

        .tag {
          display: inline-block;
          font-size: 0.9rem;
          padding: 0.5rem 1rem;
          background-color: var(--bg-card);
          color: var(--text-secondary);
          border: 1px solid var(--border-medium);
          border-radius: 6px;
          font-weight: 500;
        }

        .meanings-section {
          margin-bottom: 3.5rem;
        }

        .section-heading {
          font-size: 1.6rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 1.25rem;
        }

        .meanings-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .meaning-item {
          font-size: 1.2rem;
          line-height: 1.7;
          color: var(--text-primary);
          padding-left: 1.75rem;
          position: relative;
        }

        .meaning-item::before {
          content: "•";
          position: absolute;
          left: 0;
          top: 0;
          font-size: 1.5rem;
          font-weight: 700.5rem;
        }

        .examples-container {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .example-block {
          display: grid;
          grid-template-columns: auto 1fr;
          gap: 1.25rem;
          align-items: flex-start;
          background-color: var(--bg-card);
          padding: 1.5rem;
          border-radius: 10px;
          border: 1px solid var(--border-medium);
        }

        @media (max-width: 640px) {
          .example-block {
            grid-template-columns: 1fr;
            gap: 1rem;
          }

          .example-number {
            width: 2rem !important;
            height: 2rem !important;
            font-size: 1rem !important;
          }
        }

        .example-number {
          flex-shrink: 0;
          width: 2.25rem;
          height: 2.25rem;
          background-color: var(--accent);
          color: var(--text-primary);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 1.1rem;
        }

        .example-content {
          flex: 1;
          min-width: 0;
        }

        .example-brunei {
          font-size: 1.2rem;
          line-height: 1.7;
          margin-bottom: 1rem;
          color: var(--text-primary);
        }

        .example-brunei strong {
          color: var(--text-primary);
          font-weight: 700;
          display: inline-block;
          margin-right: 0.5rem;
        }

        .example-translation {
          font-size: 1.05rem;
          line-height: 1.7;
          margin-bottom: 0.75rem;
          color: var(--text-secondary);
        }

        .example-translation:last-child {
          margin-bottom: 0;
        }

        .example-translation strong {
          color: var(--text-primary);
          font-weight: 600;
          display: inline-block;
          margin-right: 0.5rem;
        }

        @media (min-width: 768px) {
          .word-page {
            padding: 0;
          }

          .example-number {
            width: 2.5rem;
            height: 2.5rem;
            font-size: 1.2rem;
          }

          .example-brunei {
            font-size: 1.25rem;
          }

          .example-translation {
            font-size: 1.1rem;
          }
        }

        @media (min-width: 1024px) {
          .meanings-section {
            margin-bottom: 4rem;
          }

          .examples-section {
            margin-bottom: 4rem;
          }

          .section-heading {
            font-size: 1.75

        @media (min-width: 768px) {
          .example-number {
            width: 3rem;
            height: 3rem;
            font-size: 1.4rem;
          }
        }
      `}</style>
    </article>
  );
}
