"use client";
import { useState } from "react";
import { useSettings } from "./SettingsProvider";

export function SettingsPanel() {
  const { arabicFont, arabicFontSize, translationFontSize, setArabicFont, setArabicFontSize, setTranslationFontSize } = useSettings();
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-xl shadow-black/20 backdrop-blur">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-white">Settings</h2>
          <p className="mt-1 text-sm text-slate-400">Font and size controls are saved in your browser.</p>
        </div>
        <button
          type="button"
          onClick={() => setOpen((current) => !current)}
          className="rounded-full bg-white/5 px-4 py-2 text-sm text-slate-200 transition hover:bg-white/10 sm:hidden"
        >
          {open ? "Hide" : "Show"}
        </button>
      </div>

      <div className={`${open ? "mt-6 block" : "mt-6 hidden sm:block"}`}>
        <div className="space-y-6">
          <div>
            <label className="mb-3 block text-sm font-medium text-slate-300">Arabic font</label>
            <select
              value={arabicFont}
              onChange={(event) => setArabicFont(event.target.value as "scheherazade" | "amiri")}
              className="w-full rounded-3xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
            >
              <option value="scheherazade">Scheherazade New</option>
              <option value="amiri">Amiri</option>
            </select>
          </div>

          <div>
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-slate-300">Arabic font size</p>
                <p className="mt-1 text-sm text-slate-500">{arabicFontSize.toFixed(1)} rem</p>
              </div>
              <span className="rounded-full bg-white/5 px-3 py-1 text-sm text-slate-300">Text size</span>
            </div>
            <input
              type="range"
              min="1.2"
              max="2.8"
              step="0.1"
              value={arabicFontSize}
              onChange={(event) => setArabicFontSize(Number(event.target.value))}
              className="mt-4 w-full"
            />
          </div>

          <div>
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-slate-300">Translation font size</p>
                <p className="mt-1 text-sm text-slate-500">{translationFontSize.toFixed(1)} rem</p>
              </div>
              <span className="rounded-full bg-white/5 px-3 py-1 text-sm text-slate-300">Text size</span>
            </div>
            <input
              type="range"
              min="0.9"
              max="1.4"
              step="0.05"
              value={translationFontSize}
              onChange={(event) => setTranslationFontSize(Number(event.target.value))}
              className="mt-4 w-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
