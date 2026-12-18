import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import HttpApi from 'i18next-http-backend';
import intervalPlural from 'i18next-intervalplural-postprocessor';

i18n
  .use(initReactI18next)
  .use(LanguageDetector)
  .use(intervalPlural)
  .use(HttpApi)
  .init({
    fallbackLng: 'en',
    interpolation: { escapeValue: false }, // JSX and TSX safe for injection
    backend: {
      loadPath: '/locales/{{lng}}.json', // Lazy load on use
    },
  })
  .then(() => {
    /* */
  })
  .catch(() => {
    /* */
  });

export default i18n;
