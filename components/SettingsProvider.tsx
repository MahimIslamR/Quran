"use client";
import { createContext, useContext, useEffect, useMemo, useState } from "react";

type SettingsState = {
  arabicFont: "scheherazade" | "amiri";
  arabicFontSize: number;
  translationFontSize: number;
  setArabicFont: (font: "scheherazade" | "amiri") => void;
  setArabicFontSize: (value: number) => void;
  setTranslationFontSize: (value: number) => void;
};

const SettingsContext = createContext<SettingsState | undefined>(undefined);

const STORAGE_KEY = "quran-reader-settings";

const defaultSettings = {
  arabicFont: "scheherazade" as const,
  arabicFontSize: 1.9,
  translationFontSize: 1.0,
};

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [arabicFont, setArabicFont] = useState<"scheherazade" | "amiri">(defaultSettings.arabicFont);
  const [arabicFontSize, setArabicFontSize] = useState(defaultSettings.arabicFontSize);
  const [translationFontSize, setTranslationFontSize] = useState(defaultSettings.translationFontSize);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored) as Partial<typeof defaultSettings>;
        if (parsed.arabicFont) setArabicFont(parsed.arabicFont as "scheherazade" | "amiri");
        if (typeof parsed.arabicFontSize === "number") setArabicFontSize(parsed.arabicFontSize);
        if (typeof parsed.translationFontSize === "number") setTranslationFontSize(parsed.translationFontSize);
      } catch {
        // ignore malformed stored value
      }
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ arabicFont, arabicFontSize, translationFontSize })
    );
    document.documentElement.style.setProperty("--arabic-size", `${arabicFontSize}rem`);
    document.documentElement.style.setProperty("--translation-size", `${translationFontSize}rem`);
  }, [arabicFont, arabicFontSize, translationFontSize]);

  const value = useMemo(
    () => ({ arabicFont, arabicFontSize, translationFontSize, setArabicFont, setArabicFontSize, setTranslationFontSize }),
    [arabicFont, arabicFontSize, translationFontSize]
  );

  return (
    <SettingsContext.Provider value={value}>
      <div className={arabicFont === "amiri" ? "font-arabic-alt" : "font-arabic"}>{children}</div>
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error("useSettings must be used within SettingsProvider");
  }
  return context;
}
