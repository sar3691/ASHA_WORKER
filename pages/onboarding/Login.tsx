
import React, { useState } from 'react';
// FIX: Replaced useHistory with useNavigate for v6 compatibility.
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import { useTranslation } from '../../hooks/useTranslation';

const Login: React.FC = () => {
  const { login, onboardingRole } = useAppContext();
  // FIX: Used useNavigate for navigation.
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  const handleLogin = () => {
    if (name && phone && onboardingRole) {
      login(name, phone);
      navigate('/home');
    }
  };

  return (
    <Card>
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold">{t('onboarding.login.welcome')}</h1>
        <p className="text-gray-600">{t('onboarding.login.prompt')}</p>
      </div>
      <div className="space-y-4">
        <Input
          label={t('onboarding.login.name_label')}
          type="text"
          placeholder={t('onboarding.login.name_placeholder')}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <Input
          label={t('onboarding.login.phone_label')}
          type="tel"
          placeholder={t('onboarding.login.phone_placeholder')}
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
      </div>
      <div className="mt-8">
        <Button onClick={handleLogin} disabled={!name || !phone}>
          {t('onboarding.login.button')}
        </Button>
      </div>
    </Card>
  );
};

export default Login;
