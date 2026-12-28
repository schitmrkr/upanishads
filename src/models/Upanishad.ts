export interface Translation {
  english: string;
  nepali: string;
}

export interface Commentary {
  author: string;
  text: string;
}

export interface Verse {
  id: string;
  sanskrit: string;
  transliteration: string;
  translations: Translation;
  commentary: Commentary;
}

export interface Section {
  id: string;
  name: string;
  verses: Verse[];
}

export interface Upanishad {
  id: string;
  name: string;
  sanskritName: string;
  category: string;
  sections: Section[];
}

export interface VerseEntry {
  verse: Verse;
  section: Section;
  index: number;
  total: number;
}
