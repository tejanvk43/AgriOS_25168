import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from './locales/en.json';
import hi from './locales/hi.json';
import te from './locales/te.json';
import bn from './locales/bn.json';
import ta from './locales/ta.json';
import mr from './locales/mr.json';
import gu from './locales/gu.json';
import kn from './locales/kn.json';
import pa from './locales/pa.json';
import or from './locales/or.json';
import ml from './locales/ml.json';
import as from './locales/as.json';
import ur from './locales/ur.json';
import sa from './locales/sa.json';
import ks from './locales/ks.json';
import kok from './locales/kok.json';
import mai from './locales/mai.json';
import doi from './locales/doi.json';
import mni from './locales/mni.json';
import sd from './locales/sd.json';
import ne from './locales/ne.json';
import sat from './locales/sat.json';
import bho from './locales/bho.json';

const resources = {
    en: { translation: en },
    hi: { translation: hi },
    te: { translation: te }, // Telugu
    bn: { translation: bn }, // Bengali
    mr: { translation: mr }, // Marathi
    ta: { translation: ta }, // Tamil
    gu: { translation: gu }, // Gujarati
    kn: { translation: kn }, // Kannada
    pa: { translation: pa }, // Punjabi
    or: { translation: or }, // Odia
    ml: { translation: ml }, // Malayalam
    as: { translation: as }, // Assamese
    ur: { translation: ur }, // Urdu
    sa: { translation: sa }, // Sanskrit
    ks: { translation: ks }, // Kashmiri
    kok: { translation: kok }, // Konkani
    mai: { translation: mai }, // Maithili
    doi: { translation: doi }, // Dogri
    mni: { translation: mni }, // Manipuri
    sd: { translation: sd }, // Sindhi
    ne: { translation: ne }, // Nepali
    sat: { translation: sat }, // Santali
    bho: { translation: bho }, // Bhojpuri
};

// Get saved language from localStorage or default to 'en'
const savedLanguage = localStorage.getItem('language') || 'en';

i18n
    .use(initReactI18next)
    .init({
        resources,
        lng: savedLanguage, // Use saved language
        fallbackLng: 'en',
        interpolation: {
            escapeValue: false,
        },
    });

export default i18n;
