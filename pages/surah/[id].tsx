import Link from "next/link";
import { useMemo } from "react";
import { getSurahById, surahs, Verse } from "../../lib/quran";
import { SettingsPanel } from "../../components/SettingsPanel";
import { SurahCard } from "../../components/SurahCard";

type Props = {
  surah: (typeof surahs)[number] | null;
};

export default function SurahPage({ surah }: Props) {
  if (!surah) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100">
        <div className="mx-auto max-w-4xl px-4 py-12 text-center">
          <h1 className="text-3xl font-semibold">Surah not found</h1>
          <p className="mt-4 text-slate-400">Please choose a valid surah from the homepage.</p>
          <Link href="/" className="mt-6 inline-flex rounded-full bg-cyan-500 px-6 py-3 text-white hover:bg-cyan-400">
            Back home
          </Link>
        </div>
      </div>
    );
  }

  const otherSurahs = useMemo(() => surahs.filter((item) => item.id !== surah.id).slice(0, 6), [surah.id]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col gap-8 px-4 py-6 lg:flex-row lg:px-6">
        <div className="w-full lg:w-3/4">
          <div className="mb-8 rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-xl shadow-black/20 backdrop-blur">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">Surah {surah.id}</p>
                <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white sm:text-5xl">{surah.name_english}</h1>
                <p className="mt-2 text-2xl font-semibold text-cyan-200 font-arabic">{surah.name_arabic}</p>
              </div>
              <Link href="/" className="rounded-full border border-cyan-500 px-5 py-3 text-cyan-200 transition hover:bg-cyan-500/10">
                Back to list
              </Link>
            </div>
            <p className="mt-4 text-slate-400">{surah.verses_count} verses · {surah.revelation_place}</p>
          </div>

          <div className="space-y-4">
            {surah.verses.map((verse) => (
              <article key={verse.verse_key} className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-xl shadow-black/20 backdrop-blur">
                <div className="flex flex-wrap items-center justify-between gap-3 text-slate-400">
                  <span>Verse {verse.verse_number}</span>
                  <span className="rounded-full bg-white/5 px-3 py-1 text-sm">{verse.verse_key}</span>
                </div>
                <p className="mt-5 text-right text-3xl leading-tight text-cyan-200 font-arabic" style={{ fontSize: "var(--arabic-size, 1.9rem)" }}>
                  {verse.text_uthmani}
                </p>
                <p className="mt-5 text-slate-300" style={{ fontSize: "var(--translation-size, 1rem)" }}>
                  {verse.translation}
                </p>
              </article>
            ))}
          </div>
        </div>

        <aside className="w-full lg:w-1/4">
          <SettingsPanel />
          <div className="mt-6 rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-xl shadow-black/20 backdrop-blur">
            <h2 className="text-lg font-semibold text-white">Related Surahs</h2>
            <div className="mt-4 space-y-4">
              {otherSurahs.map((item) => (
                <SurahCard key={item.id} surah={item} compact />
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

export async function getStaticPaths() {
  const paths = surahs.map((surah) => ({ params: { id: String(surah.id) } }));
  return { paths, fallback: false };
}

export async function getStaticProps({ params }: { params: { id: string } }) {
  const surahId = Number(params.id);
  return {
    props: {
      surah: getSurahById(surahId),
    },
  };
}
