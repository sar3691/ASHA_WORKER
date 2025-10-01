
import React from 'react';
// FIX: Replaced withRouter HOC with useNavigate hook for v6 compatibility.
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';

interface TopBarProps {
  title: string;
  showBack?: boolean;
  actions?: React.ReactNode;
}

// FIX: Removed RouteComponentProps and used the useNavigate hook.
const TopBar: React.FC<TopBarProps> = ({ title, showBack = false, actions }) => {
  const { syncStatus } = useAppContext();
  const navigate = useNavigate();

  const getSyncChipColor = () => {
    switch (syncStatus) {
      case 'Synced':
        return 'bg-green-100 text-green-800';
      case 'Syncing...':
        return 'bg-yellow-100 text-yellow-800';
      case 'Offline':
        return 'bg-gray-200 text-gray-700';
    }
  };

  return (
    <header className="sticky top-0 bg-white/80 backdrop-blur-md shadow-sm p-4 flex items-center justify-between z-40">
      <div className="flex items-center">
        {showBack && (
          // FIX: Used navigate(-1) for back navigation.
          <button onClick={() => navigate(-1)} className="mr-2 p-2 rounded-full hover:bg-gray-100">
            <span className="material-icons text-gray-700">arrow_back</span>
          </button>
        )}
        <h1 className="text-xl font-bold text-gray-800">{title}</h1>
      </div>
      <div className="flex items-center space-x-4">
        <div className={`px-3 py-1 text-xs font-semibold rounded-full ${getSyncChipColor()}`}>
          {syncStatus}
        </div>
        {actions}
      </div>
    </header>
  );
};

// FIX: Removed withRouter HOC wrapper.
export default TopBar;
