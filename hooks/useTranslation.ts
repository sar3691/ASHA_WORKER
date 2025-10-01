import { useAppContext } from '../context/AppContext';
import { translations, TranslationKey, LanguageCode } from '../translations';

export const useTranslation = () => {
    const { language } = useAppContext();

    const t = (key: TranslationKey): string => {
        const translationSet = translations[key];
        if (!translationSet) {
            console.warn(`Translation key "${key}" not found.`);
            return key;
        }
        return translationSet[language as LanguageCode] || translationSet['en'];
    };

    return { t };
};
