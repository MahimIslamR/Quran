import Link from "next/link";
import { useMemo, useState } from "react";
import { matchAyahs, surahs } from "../lib/quran";
import { SettingsPanel } from "../components/SettingsPanel";
import { SurahCard } from "../components/SurahCard";

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const searchResults = useMemo(() => matchAyahs(searchTerm), [searchTerm]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col gap-8 px-4 py-6 lg:flex-row lg:px-6">
        <div className="w-full lg:w-3/4">
          <header className="mb-8 rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-xl shadow-black/20 backdrop-blur">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">Quran Reader</p>
                <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white sm:text-5xl">Browse the Quran</h1>
                <p className="mt-4 max-w-2xl text-slate-300">
                  Read all 114 surahs with Arabic text and English translation. Search ayahs by translation text and keep your font preferences saved.
                </p>
              </div>
            </div>
          </header>

          <section className="mb-8 rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-xl shadow-black/20 backdrop-blur">
            <label className="mb-3 block text-sm font-medium text-slate-300">Search ayahs by translation</label>
            <input
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search for mercy, guidance, prayer..."
              className="w-full rounded-3xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
            />
          </section>

          {searchTerm ? (
            <section className="space-y-4">
              <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-xl shadow-black/20 backdrop-blur">
                <h2 className="text-xl font-semibold text-white">Search Results</h2>
                <p className="mt-2 text-sm text-slate-400">{searchResults.length} ayah(s) found.</p>
              </div>
              <div className="space-y-4">
                {searchResults.map(({ surah, verse }) => (
                  <article key={verse.verse_key} className="rounded-3xl border border-white/10 bg-slate-900/80 p-5 shadow-xl shadow-black/20 backdrop-blur">
                    <div className="flex flex-col gap-3 sm:flex-row sm:justify-between sm:items-start">
                      <div>
                        <Link href={`/surah/${surah.id}`} className="text-cyan-300 hover:text-cyan-200">
                          {surah.id}. {surah.name_english} — {surah.name_arabic}
                        </Link>
                        <p className="mt-2 text-sm text-slate-400">{verse.verse_key}</p>
                      </div>
                      <div className="rounded-full bg-white/5 px-4 py-2 text-sm text-slate-300">
                        {surah.verses_count} verses
                      </div>
                    </div>
                    <p className="mt-4 text-right text-3xl leading-tight text-cyan-200 font-arabic" style={{ fontSize: "1.75rem" }}>
                      {verse.text_uthmani}
                    </p>
                    <p className="mt-4 text-slate-300">{verse.translation}</p>
                  </article>
                ))}
              </div>
            </section>
          ) : (
            <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {surahs.map((surah) => (
                <SurahCard key={surah.id} surah={surah} />
              ))}
            </section>
          )}
        </div>

        <aside className="w-full lg:w-1/4">
          <SettingsPanel />
          <div className="mt-6 rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-xl shadow-black/20 backdrop-blur">
            <h2 className="text-lg font-semibold text-white">Quick Start</h2>
            <p className="mt-3 text-slate-400">Choose a surah card to read the Arabic verses and English translation. Use the search box to find ayahs across all chapters.</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
