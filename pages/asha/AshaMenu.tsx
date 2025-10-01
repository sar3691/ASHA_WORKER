
import React from 'react';
// FIX: Replaced useHistory with useNavigate for v6 compatibility.
import { useNavigate } from 'react-router-dom';
import TopBar from '../../components/layout/TopBar';
import PageWrapper from '../../components/layout/PageWrapper';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { useAppContext } from '../../context/AppContext';
import { ChevronRightIcon } from '../../components/icons/Icons';

const AshaMenu: React.FC = () => {
  const { logout } = useAppContext();
  // FIX: Used useNavigate for navigation.
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/onboarding/language');
  };

  const menuItems = [
    { name: 'Profile', action: () => {} },
    { name: 'Language', action: () => {} },
    { name: 'Notifications', action: () => {} },
    { name: 'Sync & Storage', action: () => {} },
    { name: 'About & Support', action: () => {} },
  ];

  return (
    <div>
      <TopBar title="Menu" />
      <PageWrapper>
        <Card className="!p-0">
          <ul>
            {menuItems.map((item, index) => (
              <li 
                key={item.name}
                onClick={item.action}
                className={`flex justify-between items-center p-4 cursor-pointer hover:bg-gray-50 ${index < menuItems.length - 1 ? 'border-b border-gray-200' : ''}`}
              >
                <span className="text-gray-800 font-medium">{item.name}</span>
                <ChevronRightIcon className="w-5 h-5 text-gray-400" />
              </li>
            ))}
          </ul>
        </Card>
        <div className="mt-6">
            <Button onClick={handleLogout} variant="secondary">
              Logout
            </Button>
        </div>
      </PageWrapper>
    </div>
  );
};

export default AshaMenu;
