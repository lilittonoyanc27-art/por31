/**
 * Types for the Spanish Pretérito Perfecto Learning App
 */

export interface Sentence {
  id: number;
  spanish: string;
  armenian: string;
  verbs: Array<{
    term: string;
    infinitive: string;
    translation: string;
  }>;
}

export interface VerbGlossary {
  form: string;
  infinitive: string;
  translation: string;
  type: 'regular' | 'irregular';
  example: string;
  exampleArmenian: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface ParticiplePair {
  infinitive: string;
  participle: string;
  translation: string;
  isIrregular: boolean;
}

export interface TranslateChallenge {
  armenian: string;
  correctSpanish: string;
  words: string[];
}
