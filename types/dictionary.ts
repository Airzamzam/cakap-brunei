/**
 * Data model for Brunei Dictionary entries
 */

/**
 * Represents an example sentence with translations
 */
export interface DictionaryExample {
  /** Example sentence in Brunei Malay */
  brunei: string;
  /** English translation */
  english: string;
  /** Standard Malay translation */
  malay: string;
}

/**
 * Represents a pronunciation audio file
 */
export interface Pronunciation {
  /** URL to the audio file */
  url: string;
  /** Optional label for the pronunciation (e.g., "formal", "informal") */
  label?: string;
}

/**
 * Main dictionary entry interface
 */
export interface DictionaryEntry {
  /** Unique identifier for the entry */
  id: string;
  /** The word or phrase in Brunei Malay */
  word: string;
  /** English definitions */
  definition_en: string[];
  /** Standard Malay definitions */
  definition_ms: string[];
  /** Categorization tags (e.g., "noun", "verb", "informal", "slang") */
  tags: string[];
  /** Usage examples with translations */
  examples: DictionaryExample[];
  /** Alternative spellings or word variants */
  variants: string[];
  /** Optional pronunciation audio files */
  pronunciations?: Pronunciation[];
  /** Timestamp when the entry was created */
  createdAt?: Date;
  /** Timestamp when the entry was last updated */
  updatedAt?: Date;
}

/**
 * Type for creating a new dictionary entry (without generated fields)
 */
export type CreateDictionaryEntry = Omit<DictionaryEntry, 'id' | 'createdAt' | 'updatedAt'>;

/**
 * Type for updating an existing dictionary entry (all fields optional except id)
 */
export type UpdateDictionaryEntry = Partial<Omit<DictionaryEntry, 'id'>> & {
  id: string;
};

/**
 * Search filters for dictionary queries
 */
export interface DictionarySearchFilters {
  /** Search query string */
  query?: string;
  /** Filter by specific tags */
  tags?: string[];
  /** Filter by language (searches in definitions) */
  language?: 'en' | 'ms' | 'both';
  /** Maximum number of results */
  limit?: number;
}
