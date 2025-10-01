
import React from 'react';
import TopBar from '../../components/layout/TopBar';
import PageWrapper from '../../components/layout/PageWrapper';
import Card from '../../components/ui/Card';

const MotherHome: React.FC = () => {
  return (
    <div className="bg-gray-50 min-h-full">
      <TopBar title="Hi, Sunita" />
      <PageWrapper>
        <Card className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white">
          <h2 className="text-lg font-bold">Next ANC Visit</h2>
          <p className="text-2xl font-semibold mt-1">August 10, 2024</p>
          <p className="text-sm opacity-90 mt-2">at your local Anganwadi Center.</p>
        </Card>

        <Card>
          <h2 className="text-lg font-bold text-gray-800 mb-2">My Medications</h2>
          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
              <p className="font-medium text-green-800">Iron Folic Acid (IFA)</p>
              <span className="text-sm font-semibold text-green-700">Taken Today</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-yellow-50 rounded-lg">
              <p className="font-medium text-yellow-800">Calcium</p>
              <span className="text-sm font-semibold text-yellow-700">Due Today</span>
            </div>
          </div>
        </Card>

        <Card>
          <h2 className="text-lg font-bold text-gray-800 mb-2">Education Spotlight</h2>
          <div className="flex items-center space-x-4">
            <div className="bg-blue-100 rounded-lg p-3">
              <span className="material-icons text-blue-600">play_circle</span>
            </div>
            <div>
              <h3 className="font-semibold">Nutrition During Pregnancy</h3>
              <p className="text-sm text-gray-600">Listen to an audio guide about healthy eating.</p>
            </div>
          </div>
        </Card>
      </PageWrapper>
    </div>
  );
};

export default MotherHome;
