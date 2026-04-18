import quranData from "../data/quran.json";

export type Verse = {
  verse_number: number;
  verse_key: string;
  text_uthmani: string;
  translation: string;
};

export type Surah = {
  id: number;
  name_arabic: string;
  name_english: string;
  name_simple: string;
  verses_count: number;
  bismillah_pre: boolean;
  revelation_place: string;
  verses: Verse[];
};

export const surahs: Surah[] = quranData.surahs;

export function getSurahById(id: number) {
  return surahs.find((surah) => surah.id === id) ?? null;
}

export function matchAyahs(query: string) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return [];
  }
  const results: Array<{ surah: Surah; verse: Verse }> = [];
  for (const surah of surahs) {
    for (const verse of surah.verses) {
      if (verse.translation.toLowerCase().includes(normalized)) {
        results.push({ surah, verse });
      }
    }
  }
  return results;
}
