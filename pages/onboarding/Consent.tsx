
import React, { useState } from 'react';
// FIX: Replaced useHistory with useNavigate for v6 compatibility.
import { useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import { useTranslation } from '../../hooks/useTranslation';

const Consent: React.FC = () => {
  // FIX: Used useNavigate for navigation.
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [agreed, setAgreed] = useState(false);

  return (
    <Card>
      <h1 className="text-2xl font-bold mb-4 text-center">{t('onboarding.consent.title')}</h1>
      <p className="text-gray-600 mb-6 text-sm">
        {t('onboarding.consent.text')}
      </p>
      <div className="flex items-start mb-6">
        <input
          id="consent-checkbox"
          type="checkbox"
          checked={agreed}
          onChange={() => setAgreed(!agreed)}
          className="h-5 w-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500 mt-0.5"
        />
        <label htmlFor="consent-checkbox" className="ml-3 text-sm text-gray-700">
          {t('onboarding.consent.checkbox')}
        </label>
      </div>
      <div className="text-center mb-6">
        <a href="#" className="text-sm text-blue-600 hover:underline">{t('onboarding.consent.policy')}</a>
      </div>
      <Button onClick={() => navigate('/onboarding/login')} disabled={!agreed}>
        {t('onboarding.consent.agree')}
      </Button>
    </Card>
  );
};

export default Consent;
