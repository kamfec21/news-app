export const SupportedLanguages = {
    Arabic: "ar",
    Chinese: "zh",
    Dutch: "nl",
    English: "en",
    French: "fr",
    German: "de",
    Greek: "el",
    Hindi: "hi",
    Italian: "it",
    Japanese: "ja",
    Malayalam: "ml",
    Marathi: "mr",
    Norwegian: "no",
    Portuguese: "pt",
    Romanian: "ro",
    Russian: "ru",
    Spanish: "es",
    Swedish: "sv",
    Tamil: "ta",
    Telugu: "te",
    Ukrainian: "uk",
} as const;

export type LanguageLabel = keyof typeof SupportedLanguages;
export type LanguageCode = (typeof SupportedLanguages)[LanguageLabel];

export const AVAILABLE_LANGUAGES = Object.keys(SupportedLanguages) as LanguageLabel[];

// Helpers for label ⇄ code
export const languageLabelToCode = (label: LanguageLabel): LanguageCode =>
  SupportedLanguages[label];

export const languageCodeToLabel = (code: LanguageCode): LanguageLabel => {
  const entry = Object.entries(SupportedLanguages).find(([, v]) => v === code);
  return (entry?.[0] ?? "English") as LanguageLabel;
};