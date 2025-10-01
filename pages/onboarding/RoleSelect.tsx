
import React, { useState } from 'react';
// FIX: Replaced useHistory with useNavigate for v6 compatibility.
import { useNavigate } from 'react-router-dom';
import { UserRole } from '../../types';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import { useAppContext } from '../../context/AppContext';
import { useTranslation } from '../../hooks/useTranslation';

const RoleSelect: React.FC = () => {
  // FIX: Used useNavigate for navigation.
  const navigate = useNavigate();
  const { setOnboardingRole } = useAppContext();
  const { t } = useTranslation();
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);

  const roles = [
    { role: UserRole.ASHA, title: t('onboarding.role.asha.title'), desc: t('onboarding.role.asha.desc') },
    { role: UserRole.Mother, title: t('onboarding.role.mother.title'), desc: t('onboarding.role.mother.desc') },
    { role: UserRole.Child, title: t('onboarding.role.caregiver.title'), desc: t('onboarding.role.caregiver.desc') },
  ];

  const handleSelect = (role: UserRole) => {
    setSelectedRole(role);
    setOnboardingRole(role);
  };

  return (
    <Card className='text-center'>
      <h1 className="text-2xl font-bold mb-2">{t('onboarding.role.title')}</h1>
      <p className="text-gray-600 mb-6">{t('onboarding.role.prompt')}</p>
      <div className="space-y-3 mb-8">
        {roles.map(({ role, title, desc }) => (
          <button
            key={role}
            onClick={() => handleSelect(role)}
            className={`w-full p-4 rounded-lg border-2 text-left transition-colors ${selectedRole === role ? 'bg-blue-50 border-blue-500' : 'bg-white border-gray-300 hover:bg-gray-50'}`}
          >
            <h3 className="font-bold text-gray-800">{title}</h3>
            <p className="text-sm text-gray-600">{desc}</p>
          </button>
        ))}
      </div>
      <Button 
        onClick={() => navigate('/onboarding/consent')}
        disabled={!selectedRole}
      >
        {t('onboarding.continue')}
      </Button>
    </Card>
  );
};

export default RoleSelect;
