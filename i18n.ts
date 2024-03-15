export type Locale = "en-US" | "es-ES";

import { type Resource, use } from "i18next";
import { initReactI18next } from "react-i18next";

/**
 const resources = {
  en: {
    translation: en,
  },
  es: {
    translation: es,
  },
};
*/
import locales from '../../i18n';
export default (locale: Locale, resources: Resource) =>
  use(initReactI18next).init({
    resources,
    lng: locale,
    fallbackLng: "en", // Default locale

    interpolation: {
      escapeValue: false,
    },
  });
