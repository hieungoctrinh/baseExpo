import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTranslation } from 'react-i18next';

export type SupportedLanguage = 'en' | 'vi' | 'de';

export const useLanguage = () => {
    const { i18n, t } = useTranslation();

    const currentLanguage = i18n.language as SupportedLanguage;

    const changeLanguage = async (language: SupportedLanguage) => {
        try {
            await i18n.changeLanguage(language);
            await AsyncStorage.setItem('user-language', language);
        } catch (error) {
            console.error('Error changing language:', error);
        }
    };

    const getLanguageDisplayName = (lang: SupportedLanguage) => {
        switch (lang) {
            case 'vi':
                return 'Tiếng Việt';
            case 'en':
                return 'English';
            case 'de':
                return 'Deutsch';
            default:
                return 'English';
        }
    };

    const supportedLanguages: SupportedLanguage[] = ['en', 'vi', 'de'];

    return {
        currentLanguage,
        changeLanguage,
        getLanguageDisplayName,
        supportedLanguages,
        t,
    };
};