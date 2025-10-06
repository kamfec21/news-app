import React, { createContext, useCallback, useContext, useMemo, useState } from "react";
import { SupportedLanguages, type LanguageCode } from "../enums/languages";

type LanguageContextValue = {
    language: LanguageCode;
    setLanguage: (lang: LanguageCode) => void;
};

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

type ProviderProps = {
    children: React.ReactNode;
    defaultLanguage?: LanguageCode;
    persistKey?: string; // localStorage key
};

export const LanguageProvider: React.FC<ProviderProps> = ({
                                                              children,
                                                              defaultLanguage = SupportedLanguages.English,
                                                              persistKey = "app.language",
                                                          }) => {
    const [language, _setLanguage] = useState<LanguageCode>(() => {
        const fromStorage = typeof window !== "undefined" ? localStorage.getItem(persistKey) : null;
        return (fromStorage as LanguageCode) || defaultLanguage;
    });

    const setLanguage = useCallback(
        (lang: LanguageCode) => {
            _setLanguage(lang);
            try {
                localStorage.setItem(persistKey, lang);
            } catch {
        // ignore
      }
    },
    [persistKey]
  );

    const value = useMemo(() => ({ language, setLanguage }), [language, setLanguage]);

    return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export function useLanguage(): LanguageContextValue {
    const ctx = useContext(LanguageContext);
    if (!ctx) throw new Error("useLanguage must be used within a LanguageProvider");
    return ctx;
}