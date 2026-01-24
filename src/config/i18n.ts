import AsyncStorage from '@react-native-async-storage/async-storage';
import { getLocales } from 'expo-localization';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Import translation files
import de from '../locales/de.json';
import en from '../locales/en.json';
import vi from '../locales/vi.json';

const LANGUAGE_DETECTOR = {
    type: 'languageDetector' as const,
    async: true,
    detect: async (callback: (lng: string) => void) => {
        try {
            // Try to get saved language from AsyncStorage
            const savedLanguage = await AsyncStorage.getItem('user-language');
            if (savedLanguage) {
                callback(savedLanguage);
                return;
            }

            // Fallback to device locale
            const locales = getLocales();
            const deviceLocale = locales[0]?.languageCode || 'en';

            // Check if we support the device language
            const supportedLanguages = ['en', 'vi', 'de'];
            const detectedLanguage = supportedLanguages.includes(deviceLocale)
                ? deviceLocale
                : 'en'; // Default to English

            callback(detectedLanguage);
        } catch (error) {
            console.log('Error detecting language:', error);
            callback('en'); // Default fallback
        }
    },
    init: () => { },
    cacheUserLanguage: async (lng: string) => {
        try {
            await AsyncStorage.setItem('user-language', lng);
        } catch (error) {
            console.log('Error saving language:', error);
        }
    },
};

i18n
    .use(LANGUAGE_DETECTOR)
    .use(initReactI18next)
    .init({
        compatibilityJSON: 'v4',
        resources: {
            en: { translation: en },
            vi: { translation: vi },
            de: { translation: de },
        },
        fallbackLng: 'en',
        debug: __DEV__,
        interpolation: {
            escapeValue: false,
        },
        react: {
            useSuspense: false,
        },
    });

export default i18n;