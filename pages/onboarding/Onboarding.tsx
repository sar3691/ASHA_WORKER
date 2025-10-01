
import React from 'react';
// FIX: Updated react-router-dom imports to v6 syntax, using Routes.
import { Routes, Route } from 'react-router-dom';
import LanguageSelect from './LanguageSelect';
import RoleSelect from './RoleSelect';
import Consent from './Consent';
import Login from './Login';

const Onboarding: React.FC = () => {
  // FIX: removed useRouteMatch for v6 compatibility. Nested routes are now relative.
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4">
       <div className="w-full max-w-sm mx-auto">
        {/* FIX: Replaced <Switch> with <Routes> and updated <Route> syntax for v6. */}
        <Routes>
            <Route path="language" element={<LanguageSelect />} />
            <Route path="role" element={<RoleSelect />} />
            <Route path="consent" element={<Consent />} />
            <Route path="login" element={<Login />} />
        </Routes>
       </div>
    </div>
  );
};

export default Onboarding;
