
import React from 'react';
// FIX: Updated react-router-dom imports to v6 syntax.
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useAppContext } from './context/AppContext';
import Onboarding from './pages/onboarding/Onboarding';
import AshaHome from './pages/asha/AshaHome';
import AshaTasks from './pages/asha/AshaTasks';
import AshaPatients from './pages/asha/AshaPatients';
import AddMother from './pages/asha/AddMother';
import PatientDetail from './pages/asha/PatientDetail';
import MotherHome from './pages/mother/MotherHome';
import BottomNav from './components/layout/BottomNav';
import ScanPage from './pages/asha/ScanPage';
import AshaMenu from './pages/asha/AshaMenu';
import ChildHome from './pages/child/ChildHome';

const App: React.FC = () => {
  return (
    <AppProvider>
      <Main />
    </AppProvider>
  );
};

const Main: React.FC = () => {
  const { isAuthenticated, isOffline, userRole } = useAppContext();

  const OfflineBanner = () => (
    <div className="bg-gray-700 text-white text-center py-2 text-sm fixed top-0 w-full z-50">
      You are offline. Data will sync automatically.
    </div>
  );

  // FIX: Refactored routing logic to work with react-router-dom v6's <Routes> component.
  const renderRoutes = () => {
    if (!isAuthenticated) {
      return (
        <Routes>
          <Route path="/onboarding/*" element={<Onboarding />} />
          <Route path="*" element={<Navigate to="/onboarding/language" replace />} />
        </Routes>
      );
    }

    switch (userRole) {
      case 'ASHA':
        return (
          <Routes>
            <Route path="/home" element={<AshaHome />} />
            <Route path="/tasks" element={<AshaTasks />} />
            <Route path="/patients" element={<AshaPatients />} />
            <Route path="/patient/:id" element={<PatientDetail />} />
            <Route path="/add-mother" element={<AddMother />} />
            <Route path="/scan" element={<ScanPage />} />
            <Route path="/menu" element={<AshaMenu />} />
            <Route path="*" element={<Navigate to="/home" replace />} />
          </Routes>
        );
      case 'Mother':
        return (
          <Routes>
            <Route path="/home" element={<MotherHome />} />
            <Route path="*" element={<Navigate to="/home" replace />} />
          </Routes>
        );
      case 'Child/Caregiver':
        return (
          <Routes>
            <Route path="/home" element={<ChildHome />} />
            <Route path="*" element={<Navigate to="/home" replace />} />
          </Routes>
        );
      default:
        // Fallback for any other case
        return <Navigate to="/onboarding/language" replace />;
    }
  };

  return (
    <HashRouter>
      <div className="h-screen w-screen bg-gray-100 font-sans flex flex-col">
        {isOffline && <OfflineBanner />}
        <main className={`flex-grow overflow-y-auto ${isOffline ? 'pt-8' : ''} pb-16`}>
          {renderRoutes()}
        </main>
        {isAuthenticated && userRole === 'ASHA' && <BottomNav />}
      </div>
    </HashRouter>
  );
};

export default App;
