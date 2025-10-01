
import React from 'react';
import TopBar from '../../components/layout/TopBar';
import PageWrapper from '../../components/layout/PageWrapper';
import Card from '../../components/ui/Card';

const ChildHome: React.FC = () => {
  // Mock data for caregiver dashboard
  const nextVaccine = {
    name: 'Measles-Rubella (MR) 1st Dose',
    dueDate: 'August 25, 2024',
  };

  const growthSummary = {
    weight: '9.5 kg',
    height: '75 cm',
    lastChecked: 'July 15, 2024',
  };

  return (
    <div className="bg-gray-50 min-h-full">
      <TopBar title="Hi, Caregiver" />
      <PageWrapper>
        <Card className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white">
          <h2 className="text-lg font-bold">Next Vaccine Due</h2>
          <p className="text-2xl font-semibold mt-1">{nextVaccine.name}</p>
          <p className="text-sm opacity-90 mt-2">Due on: {nextVaccine.dueDate}</p>
        </Card>

        <Card>
          <h2 className="text-lg font-bold text-gray-800 mb-2">Growth Summary</h2>
          <div className="space-y-2 text-gray-700">
            <p><strong>Last Weight:</strong> {growthSummary.weight}</p>
            <p><strong>Last Height:</strong> {growthSummary.height}</p>
            <p className="text-xs text-gray-500 mt-1">Last checked on {growthSummary.lastChecked}</p>
          </div>
        </Card>

        <Card>
          <h2 className="text-lg font-bold text-gray-800 mb-2">Health Tips</h2>
          <div className="flex items-center space-x-4">
            <div className="bg-green-100 rounded-lg p-3">
              <span className="material-icons text-green-600">lightbulb</span>
            </div>
            <div>
              <h3 className="font-semibold">Healthy Feeding Habits</h3>
              <p className="text-sm text-gray-600">Ensure a balanced diet with fruits and vegetables.</p>
            </div>
          </div>
        </Card>
      </PageWrapper>
    </div>
  );
};

export default ChildHome;