import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import en from './lang/en.json';
import es from './lang/es.json';

// Mantiene el idioma declarado del documento igual al que se está mostrando.
const syncDocumentLanguage = () => {
    document.documentElement.lang = i18n.resolvedLanguage;
};

i18n.on('initialized', syncDocumentLanguage);
i18n.on('languageChanged', syncDocumentLanguage);

i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        resources: {
            en: { translation: en },
            es: { translation: es },
        },
        supportedLngs: ['es', 'en'],
        load: 'languageOnly',
        fallbackLng: 'es',
        interpolation: {
            escapeValue: false, // React ya escapa los textos
        },
    });

export default i18n;
