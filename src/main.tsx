import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import {BrowserRouter} from "react-router-dom";
import {CssBaseline} from "@mui/material";
import {LanguageProvider} from "./context/language.context.tsx";

createRoot(document.getElementById('root')!).render(
  <StrictMode>
      <BrowserRouter basename="/felix/news-app">
          <CssBaseline/>
          <LanguageProvider>
              <App />
          </LanguageProvider>
      </BrowserRouter>
  </StrictMode>,
)
