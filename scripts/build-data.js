import fs from "node:fs";

const CHAPTERS_URL = "https://api.quran.com/api/v4/chapters";
const VERSES_URL = (chapter) =>
  `https://api.quran.com/api/v4/verses/by_chapter/${chapter}?language=en&translations=20&fields=text_uthmani,translations.text&per_page=300`;

async function fetchJson(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch ${url}: ${response.status}`);
  }
  return response.json();
}

function simplifyChapter(chapter) {
  return {
    id: chapter.id,
    name_arabic: chapter.name_arabic,
    name_english: chapter.translated_name?.name ?? chapter.name_simple,
    verses_count: chapter.verses_count,
    bismillah_pre: chapter.bismillah_pre,
    revelation_place: chapter.revelation_place,
    name_simple: chapter.name_simple
  };
}

async function build() {
  console.log("Fetching chapter metadata...");
  const chapterData = await fetchJson(CHAPTERS_URL);
  const chapters = chapterData.chapters.map(simplifyChapter);

  const surahs = [];
  for (const chapter of chapters) {
    console.log(`Fetching verses for chapter ${chapter.id} ${chapter.name_simple}...`);
    const versesData = await fetchJson(VERSES_URL(chapter.id));
    const verses = versesData.verses.map((verse) => ({
      verse_number: verse.verse_number,
      verse_key: verse.verse_key,
      text_uthmani: verse.text_uthmani,
      translation: verse.translations?.[0]?.text ?? "",
    }));

    surahs.push({
      ...chapter,
      verses,
    });
  }

  const output = { surahs };
  fs.writeFileSync("data/quran.json", JSON.stringify(output, null, 2), "utf8");
  console.log("Saved data/quran.json");
}

build().catch((error) => {
  console.error(error);
  process.exit(1);
});
