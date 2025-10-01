
import React, { useState } from 'react';
// FIX: Replaced useHistory with useNavigate for v6 compatibility.
import { useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import { useAppContext } from '../../context/AppContext';
import { useTranslation } from '../../hooks/useTranslation';
import { LanguageCode } from '../../translations';

const LanguageSelect: React.FC = () => {
  // FIX: Used useNavigate for navigation.
  const navigate = useNavigate();
  const { language, setLanguage } = useAppContext();
  const { t } = useTranslation();
  const [selectedLang, setSelectedLang] = useState<LanguageCode>(language);

  const languages: { code: LanguageCode; name: string }[] = [
    { code: 'en', name: 'English' },
    { code: 'hi', name: 'हिंदी' },
    { code: 'ta', name: 'தமிழ்' },
    { code: 'kn', name: 'ಕನ್ನಡ' },
    { code: 'te', name: 'తెలుగు' },
  ];

  const handleSelect = (langCode: LanguageCode) => {
    setSelectedLang(langCode);
    setLanguage(langCode);
  }

  return (
    <Card className='text-center'>
      <h1 className="text-2xl font-bold mb-2">{t('onboarding.language.title')}</h1>
      <p className="text-gray-600 mb-6">{t('onboarding.language.prompt')}</p>
      <div className="space-y-3 mb-8">
        {languages.map(lang => (
          <button
            key={lang.code}
            onClick={() => handleSelect(lang.code)}
            className={`w-full p-4 rounded-lg border-2 text-lg transition-colors ${selectedLang === lang.code ? 'bg-blue-100 border-blue-500 text-blue-700 font-semibold' : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400'}`}
          >
            {lang.name}
          </button>
        ))}
      </div>
      <Button onClick={() => navigate('/onboarding/role')}>{t('onboarding.continue')}</Button>
    </Card>
  );
};

export default LanguageSelect;
