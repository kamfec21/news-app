import React from "react";
import { Autocomplete, TextField } from "@mui/material";
import {
  AVAILABLE_LANGUAGES,
  languageCodeToLabel,
  languageLabelToCode,
  type LanguageLabel,
} from "../enums/languages";
import { useLanguage } from "../context/language.context";

export const LanguageSelect: React.FC = () => {
  const { language, setLanguage } = useLanguage();

  const value = languageCodeToLabel(language);

  return (
    <Autocomplete<LanguageLabel, false, false, false>
      disablePortal
      options={AVAILABLE_LANGUAGES}
      value={value}
      onChange={(_, newValue) => {
        if (!newValue) return;
        setLanguage(languageLabelToCode(newValue));
      }}
      renderInput={(params) => <TextField {...params} label="Language" />}
      sx={{ width: 300 }}
    />
  );
};

export default LanguageSelect;