
import React from 'react';
// FIX: Replaced useHistory with useNavigate for v6 compatibility.
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import TopBar from '../../components/layout/TopBar';
import PageWrapper from '../../components/layout/PageWrapper';
import Card from '../../components/ui/Card';
import { PlusIcon, TasksIcon, PatientsIcon, ScanIcon } from '../../components/icons/Icons';
import { TaskStatus } from '../../types';

const AshaHome: React.FC = () => {
  // FIX: Used useNavigate for navigation.
  const navigate = useNavigate();
  const { tasks } = useAppContext();
  
  const todayTasksCount = tasks.filter(t => t.status === TaskStatus.Due).length;
  const overdueTasksCount = tasks.filter(t => t.status === TaskStatus.Overdue).length;

  const quickActions = [
    { label: 'Add Mother', icon: PlusIcon, path: '/add-mother' },
    { label: 'View Tasks', icon: TasksIcon, path: '/tasks' },
    { label: 'Patients', icon: PatientsIcon, path: '/patients' },
    { label: 'Scan QR', icon: ScanIcon, path: '/scan' },
  ];

  return (
    <div className="bg-gray-50 min-h-full">
      <TopBar title="Hello, Meena" />
      <PageWrapper>
        <div className="grid grid-cols-2 gap-4">
          <Card onClick={() => navigate('/tasks')} className="bg-blue-50 border border-blue-200">
            <div className="text-center">
              <p className="text-3xl font-bold text-blue-600">{todayTasksCount}</p>
              <p className="text-sm font-medium text-blue-800">Today's tasks</p>
            </div>
          </Card>
          <Card onClick={() => navigate('/tasks')} className="bg-red-50 border border-red-200">
            <div className="text-center">
              <p className="text-3xl font-bold text-red-600">{overdueTasksCount}</p>
              <p className="text-sm font-medium text-red-800">Overdue</p>
            </div>
          </Card>
        </div>

        <Card>
            <h2 className="text-lg font-bold text-gray-800 mb-4">Quick Actions</h2>
            <div className="grid grid-cols-4 gap-4 text-center">
                {quickActions.map(action => (
                    <div key={action.label} onClick={() => navigate(action.path)} className="cursor-pointer p-2 rounded-lg hover:bg-gray-100">
                        <div className="bg-blue-100 text-blue-600 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-2">
                           <action.icon className="w-6 h-6" />
                        </div>
                        <p className="text-xs font-medium text-gray-700">{action.label}</p>
                    </div>
                ))}
            </div>
        </Card>
        
        <Card>
            <h2 className="text-lg font-bold text-gray-800 mb-2">Alerts</h2>
            <div className="text-center text-gray-500 py-4">
                <p>No high-risk alerts today.</p>
            </div>
        </Card>

      </PageWrapper>
    </div>
  );
};

export default AshaHome;
