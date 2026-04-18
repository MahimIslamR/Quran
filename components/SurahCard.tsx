import Link from "next/link";
import type { Surah } from "../lib/quran";

type Props = {
  surah: Surah;
  compact?: boolean;
};

export function SurahCard({ surah, compact }: Props) {
  return (
    <Link
      href={`/surah/${surah.id}`}
      className={`group block rounded-3xl border border-white/10 bg-slate-900/80 p-6 transition hover:border-cyan-400/40 hover:bg-slate-900/90 ${compact ? "" : "shadow-xl shadow-black/20"}`}
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-cyan-300">Surah {surah.id}</p>
          <h2 className="mt-3 text-xl font-semibold text-white">{surah.name_english}</h2>
          <p className="mt-2 text-slate-400">{surah.verses_count} verses</p>
        </div>
        <p className="text-right text-3xl font-semibold text-cyan-200 font-arabic" style={{ fontSize: "1.65rem" }}>
          {surah.name_arabic}
        </p>
      </div>
    </Link>
  );
}
